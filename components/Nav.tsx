import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function Nav() {
  const { count } = await supabase
    .from("failures")
    .select("*", { count: "exact", head: true });

  return (
    <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight text-white">
              Litmus
            </span>
          </Link>
          <span className="hidden sm:inline text-sm text-gray-500 italic">
            A living catalog of LLM failures
          </span>
        </div>
        <div className="flex items-center gap-4">
          {typeof count === "number" && (
            <span className="text-xs text-gray-500 font-mono">
              {count.toLocaleString()} failure{count !== 1 ? "s" : ""} cataloged
            </span>
          )}
          <Link
            href="/submit"
            className="px-4 py-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 hover:border-amber-500/30 transition-all text-sm font-medium"
          >
            Submit a Failure
          </Link>
        </div>
      </div>
    </nav>
  );
}
