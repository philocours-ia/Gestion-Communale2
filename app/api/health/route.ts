import { NextResponse } from "next/server";
import {
  DEFAULT_HYDROGEN_MODEL,
  listConversationEngines,
  resolveConversationEngine,
} from "@/lib/agents/conversation-engines";

const SUPPORTED_PROVIDERS = ["google", "anthropic"] as const;

export function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );

  const configuredProvider = (process.env.MIA_PROVIDER || "google").trim().toLowerCase();
  const validProvider = SUPPORTED_PROVIDERS.includes(
    configuredProvider as (typeof SUPPORTED_PROVIDERS)[number]
  );
  const engines = listConversationEngines();
  const hasProviderKey = (provider: "google" | "anthropic") =>
    provider === "google"
      ? Boolean(process.env.GOOGLE_API_KEY)
      : Boolean(process.env.ANTHROPIC_API_KEY);
  const readyEngineCount = engines.filter((engine) => hasProviderKey(engine.provider)).length;
  const aiStatus = readyEngineCount === engines.length
    ? "configured"
    : readyEngineCount > 0
      ? "partial"
      : "pending";
  const activeEngine = resolveConversationEngine("workspace");

  return NextResponse.json({
    app: "SYGEC-IA • OMNIA",
    status: "ok",
    integrations: {
      supabase: supabaseConfigured ? "configured" : "pending",
      ai: aiStatus,
    },
    provider: validProvider ? configuredProvider : "invalid",
    providers: [...new Set(engines.map((engine) => engine.provider))],
    model: activeEngine.model || DEFAULT_HYDROGEN_MODEL,
    engines: engines.map((engine) => ({
      ...engine,
      configured: hasProviderKey(engine.provider),
    })),
  });
}