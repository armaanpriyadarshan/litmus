"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { MODEL_GROUPS, FAILURE_CATEGORIES } from "@/lib/constants";
import type { FailureCategory, ProofType, Severity, ModelProvider } from "@/lib/types";

export default function SubmitForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 1
  const [model, setModel] = useState("");
  const [customModel, setCustomModel] = useState("");
  const [modelVersion, setModelVersion] = useState("");
  const [category, setCategory] = useState<FailureCategory | "">("");
  const [severity, setSeverity] = useState<Severity>("moderate");

  // Step 2
  const [prompt, setPrompt] = useState("");
  const [actualOutput, setActualOutput] = useState("");
  const [expectedOutput, setExpectedOutput] = useState("");
  const [description, setDescription] = useState("");

  // Step 3
  const [proofType, setProofType] = useState<ProofType>("share_link");
  const [proofUrl, setProofUrl] = useState("");
  const [apiRequest, setApiRequest] = useState("");
  const [apiResponse, setApiResponse] = useState("");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const finalModel = model === "__other__" ? customModel : model;

    // Validation
    if (!finalModel || !category || !prompt || !actualOutput || !expectedOutput) {
      setError("Please fill in all required fields.");
      return;
    }
    if (proofType === "share_link" && !proofUrl) {
      setError("Please provide a share link URL.");
      return;
    }
    if (proofType === "screenshot" && !screenshotFile) {
      setError("Please upload a screenshot.");
      return;
    }
    if (proofType === "api_log" && !apiResponse) {
      setError("Please provide at least the API response JSON.");
      return;
    }
    if (proofType === "share_link" && proofUrl) {
      try {
        new URL(proofUrl);
      } catch {
        setError("Please provide a valid URL.");
        return;
      }
    }

    setSubmitting(true);

    try {
      let screenshotPath: string | null = null;

      if (proofType === "screenshot" && screenshotFile) {
        const ext = screenshotFile.name.split(".").pop();
        const fileName = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("proof-screenshots")
          .upload(fileName, screenshotFile);

        if (uploadError) {
          setError(`Upload failed: ${uploadError.message}`);
          setSubmitting(false);
          return;
        }
        screenshotPath = fileName;
      }

      const { data, error: insertError } = await supabase
        .from("failures")
        .insert({
          model: finalModel,
          model_version: modelVersion || null,
          prompt,
          actual_output: actualOutput,
          expected_output: expectedOutput,
          failure_category: category,
          description: description || null,
          proof_type: proofType,
          proof_url: proofType === "share_link" ? proofUrl : null,
          proof_screenshot_path: screenshotPath,
          api_request_json: proofType === "api_log" ? apiRequest || null : null,
          api_response_json: proofType === "api_log" ? apiResponse : null,
          severity,
        })
        .select()
        .single();

      if (insertError) {
        setError(`Submission failed: ${insertError.message}`);
        setSubmitting(false);
        return;
      }

      router.push(`/failure/${data.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg bg-[#0d0d0d] border border-white/10 px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-colors";
  const monoInputClass = `${inputClass} font-mono`;
  const labelClass = "block text-sm font-medium text-gray-400 mb-2";
  const sectionClass = "space-y-5";

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-10">
      {/* Step 1: The Failure */}
      <div className={sectionClass}>
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-widest border-b border-white/5 pb-3">
          Step 1 — The Failure
        </h2>

        {/* Model */}
        <div>
          <label className={labelClass}>Model *</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className={inputClass}
            required
          >
            <option value="">Select a model...</option>
            {(Object.entries(MODEL_GROUPS) as [ModelProvider, string[]][]).map(
              ([provider, models]) =>
                models.length > 0 && (
                  <optgroup key={provider} label={provider}>
                    {models.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </optgroup>
                )
            )}
            <option value="__other__">Other</option>
          </select>
          {model === "__other__" && (
            <input
              type="text"
              value={customModel}
              onChange={(e) => setCustomModel(e.target.value)}
              placeholder="Enter model name"
              className={`${inputClass} mt-2`}
              required
            />
          )}
        </div>

        {/* Model Version */}
        <div>
          <label className={labelClass}>Model Version (optional)</label>
          <input
            type="text"
            value={modelVersion}
            onChange={(e) => setModelVersion(e.target.value)}
            placeholder="e.g. 2024-01-25"
            className={inputClass}
          />
        </div>

        {/* Category */}
        <div>
          <label className={labelClass}>Failure Category *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as FailureCategory)}
            className={inputClass}
            required
          >
            <option value="">Select a category...</option>
            {FAILURE_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Severity */}
        <div>
          <label className={labelClass}>Severity</label>
          <div className="flex gap-4">
            {(["minor", "moderate", "severe", "critical"] as Severity[]).map(
              (s) => (
                <label
                  key={s}
                  className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg border transition-all text-sm ${
                    severity === s
                      ? "bg-white/10 border-white/20 text-white"
                      : "bg-white/[0.02] border-white/5 text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="severity"
                    value={s}
                    checked={severity === s}
                    onChange={() => setSeverity(s)}
                    className="sr-only"
                  />
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </label>
              )
            )}
          </div>
        </div>
      </div>

      {/* Step 2: What Happened */}
      <div className={sectionClass}>
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-widest border-b border-white/5 pb-3">
          Step 2 — What Happened
        </h2>

        <div>
          <label className={labelClass}>Prompt / Input *</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Paste the prompt or input that caused the failure"
            rows={6}
            className={monoInputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Actual Output *</label>
          <textarea
            value={actualOutput}
            onChange={(e) => setActualOutput(e.target.value)}
            placeholder="Paste what the model actually produced"
            rows={6}
            className={monoInputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Expected Output *</label>
          <textarea
            value={expectedOutput}
            onChange={(e) => setExpectedOutput(e.target.value)}
            placeholder="What should the model have produced?"
            rows={6}
            className={monoInputClass}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Briefly explain why this is a failure"
            rows={3}
            className={inputClass}
          />
        </div>
      </div>

      {/* Step 3: Proof */}
      <div className={sectionClass}>
        <h2 className="text-xs font-medium text-gray-500 uppercase tracking-widest border-b border-white/5 pb-3">
          Step 3 — Proof
        </h2>

        <div>
          <label className={labelClass}>Proof Type *</label>
          <div className="flex gap-4">
            {([
              { value: "share_link", label: "Share Link" },
              { value: "api_log", label: "API Log" },
              { value: "screenshot", label: "Screenshot" },
            ] as { value: ProofType; label: string }[]).map((opt) => (
              <label
                key={opt.value}
                className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg border transition-all text-sm ${
                  proofType === opt.value
                    ? "bg-white/10 border-white/20 text-white"
                    : "bg-white/[0.02] border-white/5 text-gray-500 hover:text-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="proofType"
                  value={opt.value}
                  checked={proofType === opt.value}
                  onChange={() => setProofType(opt.value)}
                  className="sr-only"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        {proofType === "share_link" && (
          <div>
            <label className={labelClass}>Share URL *</label>
            <input
              type="url"
              value={proofUrl}
              onChange={(e) => setProofUrl(e.target.value)}
              placeholder="https://chatgpt.com/share/..."
              className={monoInputClass}
            />
          </div>
        )}

        {proofType === "api_log" && (
          <>
            <div>
              <label className={labelClass}>Request JSON (optional)</label>
              <textarea
                value={apiRequest}
                onChange={(e) => setApiRequest(e.target.value)}
                placeholder='{"model": "gpt-4o", "messages": [...]}'
                rows={6}
                className={monoInputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Response JSON *</label>
              <textarea
                value={apiResponse}
                onChange={(e) => setApiResponse(e.target.value)}
                placeholder='{"choices": [{"message": {"content": "..."}}]}'
                rows={6}
                className={monoInputClass}
              />
            </div>
          </>
        )}

        {proofType === "screenshot" && (
          <div>
            <label className={labelClass}>Screenshot *</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setScreenshotFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border file:border-white/10 file:text-sm file:font-medium file:bg-white/5 file:text-gray-300 hover:file:bg-white/10 file:cursor-pointer file:transition-colors"
            />
            <p className="text-xs text-gray-600 mt-1">Images only, max 10MB</p>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-900/20 border border-red-500/20 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-black font-semibold text-sm transition-colors"
      >
        {submitting ? "Submitting..." : "Submit Failure Report"}
      </button>
    </form>
  );
}
