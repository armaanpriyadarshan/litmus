import type { Failure } from "@/lib/types";
import { ModelBadge, CategoryBadge, VerificationBadge, SeverityDot } from "./Badge";
import CodeBlock from "./CodeBlock";
import ProofDisplay from "./ProofDisplay";
import CopyLinkButton from "./CopyLinkButton";
import { formatRelativeTime } from "@/lib/utils";

export default function FailureDetail({ failure }: { failure: Failure }) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <ModelBadge model={failure.model} />
          {failure.model_version && (
            <span className="text-xs text-gray-500 font-mono">
              v{failure.model_version}
            </span>
          )}
          <CategoryBadge category={failure.failure_category} />
          <SeverityDot severity={failure.severity} />
        </div>
        <div className="flex items-center gap-3">
          <VerificationBadge status={failure.verification_status} />
          <span className="text-xs text-gray-600 font-mono">
            {formatRelativeTime(failure.created_at)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        <CodeBlock content={failure.prompt} variant="default" label="Prompt / Input" />
        <CodeBlock content={failure.actual_output} variant="error" label="Actual Output" />
        <CodeBlock content={failure.expected_output} variant="success" label="Expected Output" />

        {failure.description && (
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
              Description
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {failure.description}
            </p>
          </div>
        )}
      </div>

      {/* Proof */}
      <div className="border-t border-white/5 pt-6">
        <ProofDisplay failure={failure} />
      </div>

      {/* Footer */}
      <div className="border-t border-white/5 pt-6">
        <CopyLinkButton />
      </div>
    </div>
  );
}
