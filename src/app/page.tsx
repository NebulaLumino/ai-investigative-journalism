"use client";

import { useState } from "react";

const PRIMARY_SOURCES = [
  "Documents",
  "Interviews",
  "Data/Statistics",
  "FOIA Records",
  "Field Observation",
  "Social Media",
  "Whistleblower",
  "Court Records",
];

const TONES = [
  "Exposé (aggressive, accusatory)",
  "Balanced (factual, neutral)",
  "Documentary (informative, measured)",
];

export default function InvestigativeJournalismPage() {
  const [primarySources, setPrimarySources] = useState<string[]>(["Documents"]);
  const [tone, setTone] = useState(TONES[0]);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function toggleSource(source: string) {
    setPrimarySources((prev) =>
      prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setResult("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: formData.get("subject"),
          knownFacts: formData.get("knownFacts"),
          primarySources: primarySources.join(", "),
          accusedParty: formData.get("accusedParty"),
          jurisdiction: formData.get("jurisdiction"),
          tone,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-700 bg-clip-text text-transparent mb-2">
            Investigative Journalism Report Generator
          </h1>
          <p className="text-gray-400">
            Structure and write rigorous investigative reports with claim verification, source matrices, and editorial standards
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-[#1a1a2e]/80 border border-purple-900/40 rounded-xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-purple-300 border-b border-purple-900/40 pb-2">
              Investigation Details
            </h2>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Subject / Topic of Investigation
              </label>
              <input
                name="subject"
                required
                placeholder="e.g., Corporate pollution of the Mississippi River by ChemicalCorp (2019-2024)"
                className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Known Facts
              </label>
              <textarea
                name="knownFacts"
                required
                rows={5}
                placeholder="List all confirmed facts, dates, documents, and statements you have already gathered. Be specific: what happened, when, where, who was involved..."
                className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Primary Sources Available
              </label>
              <div className="flex flex-wrap gap-2">
                {PRIMARY_SOURCES.map((source) => (
                  <button
                    key={source}
                    type="button"
                    onClick={() => toggleSource(source)}
                    className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${
                      primarySources.includes(source)
                        ? "bg-purple-600 border-purple-500 text-white"
                        : "bg-[#0a0a0f] border-purple-900/40 text-gray-400 hover:border-purple-600"
                    }`}
                  >
                    {source}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Accused Party / Organization
                </label>
                <input
                  name="accusedParty"
                  placeholder="e.g., ChemicalCorp, City Council, Senator X"
                  className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Jurisdiction <span className="text-gray-500 font-normal">(for legal review)</span>
                </label>
                <input
                  name="jurisdiction"
                  placeholder="e.g., Federal, State of Louisiana, EU"
                  className="w-full bg-[#0a0a0f] border border-purple-900/40 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Report Tone</label>
              <div className="flex flex-wrap gap-3">
                {TONES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={`px-4 py-2 rounded-lg border transition-all ${
                      tone === t
                        ? "bg-purple-600 border-purple-500 text-white"
                        : "bg-[#0a0a0f] border-purple-900/40 text-gray-400 hover:border-purple-600"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-purple-900/30"
          >
            {isLoading ? "Investigating..." : "Generate Investigative Report"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-purple-300">
                Investigative Report Package
              </h2>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-sm text-purple-400 hover:text-purple-300 border border-purple-700/40 px-3 py-1.5 rounded-lg transition-colors"
              >
                Copy to Clipboard
              </button>
            </div>
            <div className="bg-[#1a1a2e]/80 border border-purple-900/40 rounded-xl p-6">
              <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed font-mono">
                {result}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
