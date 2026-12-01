import { NextResponse } from "next/server";
import {
  DEFAULT_HYDROGEN_MODEL,
  DEFAULT_OPENAI_MODEL,
  listConversationEngines,
} from "@/lib/agents/conversation-engines";

const SUPPORTED_PROVIDERS = ["google", "openai"] as const;

export function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
  const provider = (process.env.MIA_PROVIDER || "google").toLowerCase();
  const providerConfigured =
    provider === "google"
      ? Boolean(process.env.GOOGLE_API_KEY)
      : provider === "openai"
        ? Boolean(process.env.OPENAI_API_KEY)
        : false;
  const validProvider = SUPPORTED_PROVIDERS.includes(
    provider as (typeof SUPPORTED_PROVIDERS)[number]
  );

  const supabaseReady = supabaseConfigured;
  const aiReady = validProvider && providerConfigured;
  const appReady = supabaseReady && aiReady;

  return NextResponse.json({
    app: "SYGEC-IA • OMNIA",
    status: appReady ? "ok" : "degraded",
    integrations: {
      supabase: supabaseReady ? "configured" : "pending",
      ai: aiReady ? "configured" : "pending",
    },
    provider: validProvider ? provider : "invalid",
    model:
      provider === "openai"
        ? process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL
        : process.env.MIA_MODEL || DEFAULT_HYDROGEN_MODEL,
    engines: listConversationEngines(),
  });
}
