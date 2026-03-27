"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { PROVIDER_FILTER_OPTIONS, FAILURE_CATEGORIES } from "@/lib/constants";

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeProvider = searchParams.get("provider") ?? "all";
  const activeCategory = searchParams.get("category") ?? "all";

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="space-y-4">
      {/* Provider filter */}
      <div className="flex flex-wrap gap-2">
        {PROVIDER_FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateFilter("provider", opt.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              activeProvider === opt.value
                ? "bg-white/10 text-white border-white/20"
                : "bg-white/[0.03] text-gray-500 border-white/5 hover:bg-white/[0.06] hover:text-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => updateFilter("category", "all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
            activeCategory === "all"
              ? "bg-white/10 text-white border-white/20"
              : "bg-white/[0.03] text-gray-500 border-white/5 hover:bg-white/[0.06] hover:text-gray-300"
          }`}
        >
          All Categories
        </button>
        {FAILURE_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => updateFilter("category", cat.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              activeCategory === cat.value
                ? "bg-white/10 text-white border-white/20"
                : "bg-white/[0.03] text-gray-500 border-white/5 hover:bg-white/[0.06] hover:text-gray-300"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
