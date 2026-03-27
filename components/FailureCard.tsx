import Link from "next/link";
import type { Failure } from "@/lib/types";
import { ModelBadge, CategoryBadge, VerificationBadge, SeverityDot } from "./Badge";
import { formatRelativeTime } from "@/lib/utils";

export default function FailureCard({ failure }: { failure: Failure }) {
  return (
    <Link href={`/failure/${failure.id}`}>
      <div className="group rounded-xl border border-white/5 bg-[#111] hover:bg-[#161616] hover:border-white/10 transition-all duration-200 p-5 space-y-3 cursor-pointer">
        {/* Header row */}
        <div className="flex flex-wrap items-center gap-2">
          <ModelBadge model={failure.model} />
          <CategoryBadge category={failure.failure_category} />
          <SeverityDot severity={failure.severity} />
          <div className="ml-auto flex items-center gap-2">
            <VerificationBadge status={failure.verification_status} />
            <span className="text-xs text-gray-600 font-mono">
              {formatRelativeTime(failure.created_at)}
            </span>
          </div>
        </div>

        {/* Prompt */}
        <div>
          <div className="text-[10px] uppercase tracking-widest text-gray-600 mb-1">Prompt</div>
          <p className="text-sm text-gray-300 font-mono line-clamp-3 leading-relaxed">
            {failure.prompt}
          </p>
        </div>

        {/* Actual output */}
        <div className="border-l-2 border-red-500/40 pl-3">
          <div className="text-[10px] uppercase tracking-widest text-gray-600 mb-1">Actual Output</div>
          <p className="text-sm text-red-300/80 font-mono line-clamp-3 leading-relaxed">
            {failure.actual_output}
          </p>
        </div>
      </div>
    </Link>
  );
}
