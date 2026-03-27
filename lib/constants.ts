import type { FailureCategory, ModelProvider, Severity } from "./types";

export const MODEL_GROUPS: Record<ModelProvider, string[]> = {
  OpenAI: [
    "GPT-5.4",
    "GPT-5.3 Codex",
    "GPT-4.1",
    "GPT-4.1 mini",
    "GPT-4o",
    "o3",
    "o4-mini",
  ],
  Anthropic: ["Claude Opus 4.6", "Claude Sonnet 4.6", "Claude Haiku 4.5"],
  Google: [
    "Gemini 3.1 Pro",
    "Gemini 2.5 Pro",
    "Gemini 2.5 Flash",
    "Gemini 2.5 Flash-Lite",
  ],
  xAI: ["Grok 4.20", "Grok 3"],
  Meta: ["Llama 4 Scout", "Llama 4 Maverick", "Llama 3.3 70B"],
  DeepSeek: ["DeepSeek R1", "DeepSeek V3"],
  Mistral: ["Mistral Large", "Mistral Medium", "Mistral Small", "Codestral"],
  Other: [],
};

export const ALL_MODELS = Object.entries(MODEL_GROUPS).flatMap(
  ([, models]) => models
);

export function getProviderForModel(model: string): ModelProvider {
  for (const [provider, models] of Object.entries(MODEL_GROUPS)) {
    if (models.includes(model)) return provider as ModelProvider;
  }
  return "Other";
}

export const PROVIDER_COLORS: Record<ModelProvider, string> = {
  OpenAI: "bg-green-600/20 text-green-400 border-green-500/30",
  Anthropic: "bg-amber-600/20 text-amber-400 border-amber-500/30",
  Google: "bg-blue-600/20 text-blue-400 border-blue-500/30",
  xAI: "bg-gray-500/20 text-gray-300 border-gray-400/30",
  Meta: "bg-purple-600/20 text-purple-400 border-purple-500/30",
  DeepSeek: "bg-teal-600/20 text-teal-400 border-teal-500/30",
  Mistral: "bg-red-600/20 text-red-400 border-red-500/30",
  Other: "bg-gray-600/20 text-gray-400 border-gray-500/30",
};

export const FAILURE_CATEGORIES: {
  value: FailureCategory;
  label: string;
}[] = [
  { value: "hallucination", label: "Hallucination" },
  { value: "reasoning", label: "Reasoning Error" },
  { value: "math", label: "Math Error" },
  { value: "logic", label: "Logic Error" },
  { value: "format", label: "Format / Structure" },
  { value: "instruction_following", label: "Instruction Following" },
  { value: "tool_use", label: "Tool Use" },
  { value: "refusal", label: "Refusal Error" },
  { value: "safety", label: "Safety" },
  { value: "other", label: "Other" },
];

export const CATEGORY_COLORS: Record<FailureCategory, string> = {
  hallucination: "bg-pink-600/20 text-pink-400 border-pink-500/30",
  reasoning: "bg-orange-600/20 text-orange-400 border-orange-500/30",
  math: "bg-yellow-600/20 text-yellow-400 border-yellow-500/30",
  logic: "bg-indigo-600/20 text-indigo-400 border-indigo-500/30",
  format: "bg-cyan-600/20 text-cyan-400 border-cyan-500/30",
  instruction_following: "bg-violet-600/20 text-violet-400 border-violet-500/30",
  tool_use: "bg-emerald-600/20 text-emerald-400 border-emerald-500/30",
  refusal: "bg-rose-600/20 text-rose-400 border-rose-500/30",
  safety: "bg-red-600/20 text-red-400 border-red-500/30",
  other: "bg-gray-600/20 text-gray-400 border-gray-500/30",
};

export const SEVERITY_COLORS: Record<Severity, string> = {
  minor: "bg-blue-500",
  moderate: "bg-yellow-500",
  severe: "bg-orange-500",
  critical: "bg-red-500",
};

export const VERIFICATION_STYLES: Record<
  string,
  { label: string; className: string }
> = {
  unverified: {
    label: "Unverified",
    className: "bg-gray-600/20 text-gray-400 border-gray-500/30",
  },
  reproduced: {
    label: "Verified",
    className: "bg-green-600/20 text-green-400 border-green-500/30",
  },
  not_reproduced: {
    label: "Not Reproduced",
    className: "bg-yellow-600/20 text-yellow-400 border-yellow-500/30",
  },
  model_updated: {
    label: "Model Updated",
    className: "bg-blue-600/20 text-blue-400 border-blue-500/30",
  },
};

export const CATEGORY_LABEL: Record<FailureCategory, string> = Object.fromEntries(
  FAILURE_CATEGORIES.map((c) => [c.value, c.label])
) as Record<FailureCategory, string>;

export const PROVIDER_FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "All" },
  { value: "OpenAI", label: "OpenAI" },
  { value: "Anthropic", label: "Anthropic" },
  { value: "Google", label: "Google" },
  { value: "xAI", label: "xAI" },
  { value: "Meta", label: "Meta" },
  { value: "DeepSeek", label: "DeepSeek" },
  { value: "Mistral", label: "Mistral" },
  { value: "Other", label: "Other" },
];
