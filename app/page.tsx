import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import { MODEL_GROUPS } from "@/lib/constants";
import type { Failure, FailureCategory, ModelProvider } from "@/lib/types";
import FailureCard from "@/components/FailureCard";
import Filters from "@/components/Filters";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ provider?: string; category?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const provider = params.provider;
  const category = params.category;

  let query = supabase
    .from("failures")
    .select("*")
    .order("created_at", { ascending: false });

  // Filter by provider (get all models for that provider)
  if (provider && provider !== "all") {
    const models = MODEL_GROUPS[provider as ModelProvider];
    if (models && models.length > 0) {
      query = query.in("model", models);
    }
  }

  // Filter by category
  if (category && category !== "all") {
    query = query.eq("failure_category", category as FailureCategory);
  }

  const { data: failures } = await query;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Suspense fallback={null}>
        <Filters />
      </Suspense>

      {failures && failures.length > 0 ? (
        <div className="grid gap-4">
          {(failures as Failure[]).map((failure) => (
            <FailureCard key={failure.id} failure={failure} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 space-y-4">
          <div className="text-5xl opacity-10 font-mono">0</div>
          <p className="text-gray-500 text-sm">
            No failures found matching your filters.
          </p>
        </div>
      )}
    </div>
  );
}
