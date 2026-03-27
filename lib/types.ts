export interface Failure {
  id: string;
  created_at: string;
  model: string;
  model_version: string | null;
  prompt: string;
  actual_output: string;
  expected_output: string;
  failure_category: FailureCategory;
  description: string | null;
  proof_type: ProofType;
  proof_url: string | null;
  proof_screenshot_path: string | null;
  api_request_json: string | null;
  api_response_json: string | null;
  verification_status: VerificationStatus;
  severity: Severity;
}

export type FailureCategory =
  | "hallucination"
  | "reasoning"
  | "math"
  | "logic"
  | "format"
  | "instruction_following"
  | "tool_use"
  | "refusal"
  | "safety"
  | "other";

export type ProofType = "share_link" | "api_log" | "screenshot";

export type VerificationStatus =
  | "unverified"
  | "reproduced"
  | "not_reproduced"
  | "model_updated";

export type Severity = "minor" | "moderate" | "severe" | "critical";

export type ModelProvider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "xAI"
  | "Meta"
  | "DeepSeek"
  | "Mistral"
  | "Other";
