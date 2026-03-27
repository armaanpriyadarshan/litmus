"use client";

import { useState } from "react";
import type { Failure } from "@/lib/types";

export default function ProofDisplay({ failure }: { failure: Failure }) {
  const [requestOpen, setRequestOpen] = useState(false);
  const [responseOpen, setResponseOpen] = useState(false);

  if (failure.proof_type === "share_link" && failure.proof_url) {
    return (
      <div>
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
          Source Conversation
        </h3>
        <a
          href={failure.proof_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-400 hover:text-amber-300 underline underline-offset-4 text-sm font-mono break-all"
        >
          {failure.proof_url}
        </a>
      </div>
    );
  }

  if (failure.proof_type === "screenshot" && failure.proof_screenshot_path) {
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/proof-screenshots/${failure.proof_screenshot_path}`;
    return (
      <div>
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
          Screenshot Proof
        </h3>
        <img
          src={url}
          alt="Proof screenshot"
          className="rounded-lg border border-white/10 max-w-full"
        />
      </div>
    );
  }

  if (failure.proof_type === "api_log") {
    return (
      <div className="space-y-3">
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          API Logs
        </h3>
        {failure.api_request_json && (
          <div>
            <button
              onClick={() => setRequestOpen(!requestOpen)}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
            >
              <span className={`transition-transform ${requestOpen ? "rotate-90" : ""}`}>▶</span>
              Request JSON
            </button>
            {requestOpen && (
              <pre className="mt-2 p-3 rounded-lg bg-[#0d0d0d] border border-white/5 text-xs font-mono text-gray-300 overflow-x-auto whitespace-pre-wrap break-words">
                {formatJson(failure.api_request_json)}
              </pre>
            )}
          </div>
        )}
        {failure.api_response_json && (
          <div>
            <button
              onClick={() => setResponseOpen(!responseOpen)}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
            >
              <span className={`transition-transform ${responseOpen ? "rotate-90" : ""}`}>▶</span>
              Response JSON
            </button>
            {responseOpen && (
              <pre className="mt-2 p-3 rounded-lg bg-[#0d0d0d] border border-white/5 text-xs font-mono text-gray-300 overflow-x-auto whitespace-pre-wrap break-words">
                {formatJson(failure.api_response_json)}
              </pre>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
}

function formatJson(str: string): string {
  try {
    return JSON.stringify(JSON.parse(str), null, 2);
  } catch {
    return str;
  }
}
