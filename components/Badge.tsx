import { getProviderForModel, PROVIDER_COLORS, CATEGORY_COLORS, CATEGORY_LABEL, VERIFICATION_STYLES, SEVERITY_COLORS } from "@/lib/constants";
import type { FailureCategory, Severity } from "@/lib/types";

export function ModelBadge({ model }: { model: string }) {
  const provider = getProviderForModel(model);
  const colors = PROVIDER_COLORS[provider];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors}`}>
      {model}
    </span>
  );
}

export function CategoryBadge({ category }: { category: FailureCategory }) {
  const colors = CATEGORY_COLORS[category];
  const label = CATEGORY_LABEL[category];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors}`}>
      {label}
    </span>
  );
}

export function VerificationBadge({ status }: { status: string }) {
  const style = VERIFICATION_STYLES[status] ?? VERIFICATION_STYLES.unverified;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.className}`}>
      {style.label}
    </span>
  );
}

export function SeverityDot({ severity }: { severity: Severity }) {
  const color = SEVERITY_COLORS[severity];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 capitalize">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      {severity}
    </span>
  );
}
