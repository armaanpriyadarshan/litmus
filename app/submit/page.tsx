import type { Metadata } from "next";
import SubmitForm from "@/components/SubmitForm";

export const metadata: Metadata = {
  title: "Submit a Failure — Litmus",
};

export default function SubmitPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Submit a Failure</h1>
        <p className="text-sm text-gray-500 mt-1">
          Document an LLM failure with proof so others can learn from it.
        </p>
      </div>
      <SubmitForm />
    </div>
  );
}
