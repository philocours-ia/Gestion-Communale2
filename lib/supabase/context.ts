import { createServerClient } from "@supabase/ssr";
import {
  createContextClient,
  verifyCredentials,
} from "@supabase/server/core";
import type { SupabaseEnv } from "@supabase/server";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";

type ContextResult =
  | {
      data: {
        supabase: ReturnType<typeof createContextClient>;
        userClaims: Record<string, unknown>;
        jwtClaims: Record<string, unknown>;
        authMode: string;
      };
      error: null;
    }
  | { data: null; error: Error };

function resolveServerEnv(): Partial<SupabaseEnv> {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  return {
    url: url || undefined,
    publishableKeys: publishableKey ? { default: publishableKey } : {},
    secretKeys: secretKey ? { default: secretKey } : {},
  };
}

let cachedJwks: SupabaseEnv["jwks"] = null;

async function loadJwks(url: string): Promise<SupabaseEnv["jwks"]> {
  if (cachedJwks) return cachedJwks;

  const jwksUrl =
    process.env.SUPABASE_JWKS_URL ||
    `${url.replace(/\/$/, "")}/auth/v1/.well-known/jwks.json`;

  try {
    const response = await fetch(jwksUrl, { cache: "no-store" });
    if (!response.ok) return null;
    cachedJwks = await response.json();
    return cachedJwks;
  } catch {
    return null;
  }
}

/**
 * Construit un client Supabase limité aux droits RLS de l'utilisateur connecté.
 * La session cookie est d'abord lue par @supabase/ssr, puis le JWT est
 * vérifié cryptographiquement par @supabase/server avant toute requête métier.
 */
export async function createVerifiedSupabaseContext(): Promise<ContextResult> {
  const baseEnv = resolveServerEnv();

  if (!baseEnv.url || !baseEnv.publishableKeys?.default) {
    return {
      data: null,
      error: new Error(
        "Configuration Supabase incomplète : URL et clé publishable requises.",
      ),
    };
  }

  const cookieStore = await cookies();
  const sessionClient = createServerClient<Database>(
    baseEnv.url,
    baseEnv.publishableKeys.default,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Les Server Components ne peuvent pas écrire les cookies.
            // proxy.ts assure le renouvellement de session en amont.
          }
        },
      },
    },
  );

  // Le proxy a déjà actualisé la session. Le JWT sera néanmoins vérifié
  // indépendamment par verifyCredentials ci-dessous.
  const {
    data: { session },
    error: sessionError,
  } = await sessionClient.auth.getSession();

  if (sessionError || !session?.access_token) {
    return {
      data: null,
      error: new Error("Authentification requise. Veuillez vous reconnecter."),
    };
  }

  const jwks = await loadJwks(baseEnv.url);
  if (!jwks) {
    return {
      data: null,
      error: new Error(
        "Impossible de charger les clés publiques JWKS de Supabase.",
      ),
    };
  }

  const env: Partial<SupabaseEnv> = { ...baseEnv, jwks };
  const { data: verifiedAuth, error } = await verifyCredentials(
    { token: session.access_token, apikey: null },
    { auth: "user", env },
  );

  if (error || !verifiedAuth) {
    return {
      data: null,
      error: error || new Error("Jeton Supabase invalide ou expiré."),
    };
  }

  const supabase = createContextClient({
    auth: { token: verifiedAuth.token },
    env,
  });

  return {
    data: {
      supabase,
      userClaims: verifiedAuth.userClaims,
      jwtClaims: verifiedAuth.jwtClaims,
      authMode: verifiedAuth.authMode,
    },
    error: null,
  };
}
