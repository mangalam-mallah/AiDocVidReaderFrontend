import { useState } from "react";
import { summarizeFile } from "../services/SummaryService";

export default function SummaryCard() {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const generateSummary = async () => {
    setLoading(true);
    setSummary("");
    try {
      const response = await summarizeFile(1);
      setSummary(response.summary);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-100 rounded-xl p-4 bg-white">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-semibold text-gray-900 text-base">Document summary</h2>
          <p className="text-xs text-gray-400 mt-0.5">AI-generated overview</p>
        </div>
        <button
          onClick={generateSummary}
          disabled={loading}
          className="flex items-center gap-1.5 bg-black text-white px-3.5 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-85 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Generating…
            </>
          ) : summary ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Regenerate
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Generate
            </>
          )}
        </button>
      </div>

      {!summary && !loading && (
        <div className="mt-4 flex flex-col items-center justify-center py-8 rounded-lg bg-gray-50 text-center gap-2">
          <svg className="w-7 h-7 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-sm text-gray-400">Click generate to summarize the selected document</p>
        </div>
      )}

      {loading && (
        <div className="mt-4 space-y-2 animate-pulse">
          <div className="h-3 bg-gray-100 rounded w-full" />
          <div className="h-3 bg-gray-100 rounded w-5/6" />
          <div className="h-3 bg-gray-100 rounded w-4/6" />
        </div>
      )}

      {summary && !loading && (
        <p className="mt-4 text-sm text-gray-600 leading-relaxed whitespace-pre-wrap border-l-2 border-gray-200 pl-3">
          {summary}
        </p>
      )}
    </div>
  );
}