export type ThinkingLevel = "low" | "medium" | "high" | "xhigh";
export type ModelProvider = "google" | "openai";

export type ConversationEngineConfig = {
  id: string;
  assistantId: string;
  label: string;
  provider: ModelProvider;
  model: string;
  envOverrideKey: string;
  generationConfig: {
    temperature: number;
    max_output_tokens: number;
    thinking_level: ThinkingLevel;
  };
};

export const DEFAULT_HYDROGEN_MODEL = "gemini-4-hydrogen";
export const DEFAULT_OPENAI_MODEL = "gpt-6.2-sol";

export const SUPPORTED_GEMINI_MODELS = new Set<string>([
  "gemini-4-hydrogen",
  "gemini-4-carbon",
]);

export const SUPPORTED_OPENAI_MODELS = new Set<string>([
  "gpt-6.2-sol",
  "gpt-6.2-astra",
  "gpt-6.1-terra",
  "gpt-6-luna",
]);

const BASE_ENGINES: Record<string, ConversationEngineConfig> = {
  workspace: {
    id: "engine-omnia",
    assistantId: "workspace",
    label: "OMNIA · Coordination",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_OMNIA",
    generationConfig: {
      temperature: 0.25,
      max_output_tokens: 1800,
      thinking_level: "medium",
    },
  },
  miora: {
    id: "engine-miora",
    assistantId: "miora",
    label: "MIORA · Gestion communale & CTD",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_MIORA",
    generationConfig: {
      temperature: 0.15,
      max_output_tokens: 2400,
      thinking_level: "high",
    },
  },
  maths: {
    id: "engine-miora-maths",
    assistantId: "maths",
    label: "FELIX · Mathématiques Terminale T12",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_MATHS",
    generationConfig: {
      temperature: 0.1,
      max_output_tokens: 2400,
      thinking_level: "high",
    },
  },
  felix: {
    id: "engine-felix",
    assistantId: "felix",
    label: "FELIX · Gestion pédagogique",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_FELIX",
    generationConfig: {
      temperature: 0.2,
      max_output_tokens: 2000,
      thinking_level: "medium",
    },
  },
  education: {
    id: "engine-education",
    assistantId: "education",
    label: "FELIX · Référentiel T12",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_FELIX",
    generationConfig: {
      temperature: 0.2,
      max_output_tokens: 2000,
      thinking_level: "medium",
    },
  },
  mia: {
    id: "engine-mia",
    assistantId: "mia",
    label: "MIA · Actes de naissance et accompagnement citoyen",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_MIA",
    generationConfig: {
      temperature: 0.35,
      max_output_tokens: 2400,
      thinking_level: "high",
    },
  },
  research: {
    id: "engine-research",
    assistantId: "research",
    label: "Recherche documentaire",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_RESEARCH",
    generationConfig: {
      temperature: 0.15,
      max_output_tokens: 2200,
      thinking_level: "medium",
    },
  },
  library: {
    id: "engine-library",
    assistantId: "library",
    label: "Bibliothèque",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_RESEARCH",
    generationConfig: {
      temperature: 0.15,
      max_output_tokens: 2000,
      thinking_level: "medium",
    },
  },
  documents: {
    id: "engine-documents",
    assistantId: "documents",
    label: "Rédaction administrative",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_DOCUMENTS",
    generationConfig: {
      temperature: 0.2,
      max_output_tokens: 2400,
      thinking_level: "medium",
    },
  },
  accounting: {
    id: "engine-accounting",
    assistantId: "accounting",
    label: "Comptabilité",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_ACCOUNTING",
    generationConfig: {
      temperature: 0.1,
      max_output_tokens: 2000,
      thinking_level: "high",
    },
  },
  history: {
    id: "engine-history",
    assistantId: "history",
    label: "Historique",
    provider: "google",
    model: DEFAULT_HYDROGEN_MODEL,
    envOverrideKey: "MIA_MODEL_HISTORY",
    generationConfig: {
      temperature: 0.2,
      max_output_tokens: 1600,
      thinking_level: "low",
    },
  },
};

export function resolveConversationEngine(
  assistantId: string = "workspace",
  assistantIntent?: string,
): ConversationEngineConfig {
  const base = BASE_ENGINES[assistantId] ?? BASE_ENGINES.workspace;
  const provider: ModelProvider =
    (process.env.MIA_PROVIDER || "google").trim().toLowerCase() === "openai"
      ? "openai"
      : "google";

  const globalDefault =
    provider === "openai"
      ? process.env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL
      : process.env.MIA_MODEL || DEFAULT_HYDROGEN_MODEL;

  const openAIOverrideKey = base.envOverrideKey.replace(
    "MIA_MODEL_",
    "OPENAI_MODEL_",
  );
  const perAssistantOverride =
    provider === "openai"
      ? process.env[openAIOverrideKey]
      : process.env[base.envOverrideKey];
  const resolvedModel = (perAssistantOverride || globalDefault).trim();

  const requestedGenerationConfig =
    assistantId === "mia" && assistantIntent === "civil"
      ? {
          temperature: 0.15,
          max_output_tokens: 2000,
          thinking_level: "medium" as ThinkingLevel,
        }
      : { ...base.generationConfig };

  // Gemini 4 Carbon does not support XHIGH.
  const generationConfig = {
    ...requestedGenerationConfig,
    thinking_level:
      provider === "google" &&
      resolvedModel === "gemini-4-carbon" &&
      requestedGenerationConfig.thinking_level === "xhigh"
        ? ("high" as ThinkingLevel)
        : requestedGenerationConfig.thinking_level,
  };

  return {
    ...base,
    provider,
    model: resolvedModel,
    generationConfig,
  };
}

export function listConversationEngines(): Array<{
  assistantId: string;
  engineId: string;
  label: string;
  model: string;
  provider: ModelProvider;
  thinkingLevel: ThinkingLevel;
}> {
  return Object.keys(BASE_ENGINES).map((assistantId) => {
    const engine = resolveConversationEngine(assistantId);
    return {
      assistantId: engine.assistantId,
      engineId: engine.id,
      label: engine.label,
      model: engine.model,
      provider: engine.provider,
      thinkingLevel: engine.generationConfig.thinking_level,
    };
  });
}
