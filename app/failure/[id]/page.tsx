import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import type { Failure } from "@/lib/types";
import FailureDetail from "@/components/FailureDetail";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const { data } = await supabase
    .from("failures")
    .select("model, failure_category")
    .eq("id", id)
    .single();

  if (!data) return { title: "Not Found — Litmus" };

  return {
    title: `${data.model} ${data.failure_category} failure — Litmus`,
  };
}

export default async function FailurePage({ params }: PageProps) {
  const { id } = await params;
  const { data, error } = await supabase
    .from("failures")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <FailureDetail failure={data as Failure} />
    </div>
  );
}
