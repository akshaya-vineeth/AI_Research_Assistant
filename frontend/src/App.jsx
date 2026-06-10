import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

export default function App() {
  const [query, setQuery] = useState("");
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);

  const generateReport = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setReport("");

    try {
      const response = await axios.post(
        "https://ai-research-assistant-x3p9.onrender.com/research",
        {
          query: query,
        }
      );

      setReport(response.data.report);
    } catch (error) {
      console.error(error);

      setReport(
        "Failed to generate report. Please check if the FastAPI backend is running."
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#312e81_0%,#000000_55%)]"></div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 flex items-center justify-center text-xl font-bold">
              AI
            </div>

            <h1 className="text-2xl font-black">
              Research Assistant
            </h1>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-8 pt-24 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300">
          ⚡ Powered by Multi-Agent AI
        </div>

        <h1 className="mt-10 text-7xl md:text-8xl font-black tracking-tight leading-none">
          <span className="bg-gradient-to-r from-violet-500 via-fuchsia-400 to-blue-500 bg-clip-text text-transparent">
            AI
          </span>{" "}
          Research Assistant
        </h1>

        <p className="mt-8 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
          Deep research. Real insights.
          Powered by intelligent AI agents that search,
          analyze and generate comprehensive reports.
        </p>
      </section>

      {/* Search Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 mt-16">
        <div className="rounded-3xl border border-white/10 bg-zinc-950/70 backdrop-blur-xl p-8 shadow-[0_0_50px_rgba(139,92,246,0.15)]">

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="What would you like to research?"
            className="
              w-full
              bg-transparent
              outline-none
              text-2xl
              md:text-3xl
              placeholder:text-zinc-500
            "
          />

          <div className="flex justify-end mt-8">
            <button
              onClick={generateReport}
              className="
                px-8
                py-4
                rounded-full
                bg-gradient-to-r
                from-violet-500
                to-blue-500
                font-semibold
                hover:scale-105
                transition
              "
            >
              {loading ? "Researching..." : "Generate Report →"}
            </button>
          </div>

        </div>
      </section>

      {/* Loading Card */}
      {loading && (
        <section className="relative z-10 max-w-5xl mx-auto px-8 mt-10">
          <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-8">

            <h2 className="text-2xl font-bold mb-6">
              Agent Activity
            </h2>

            <div className="space-y-3 text-gray-300">

              <p>🧠 Planner Agent researching topic...</p>

              <p>🔍 Search Agent gathering sources...</p>

              <p>🌐 Scraper Agent extracting content...</p>

              <p>✍️ Synthesis Agent generating report...</p>

            </div>

          </div>
        </section>
      )}

      {/* Report Section */}
      {report && (
        <section className="relative z-10 max-w-5xl mx-auto px-8 mt-10 mb-16">

          <div className="rounded-3xl border border-white/10 bg-zinc-950/70 backdrop-blur-xl p-10">

            <h2 className="text-4xl font-bold mb-8">
              Research Report
            </h2>

            <div className="max-w-none">

              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-4xl font-bold text-white mt-10 mb-6 border-b border-zinc-800 pb-4">
                      {children}
                    </h1>
                  ),

                  h2: ({ children }) => (
                    <h2 className="text-3xl font-semibold text-violet-400 mt-8 mb-4">
                      {children}
                    </h2>
                  ),

                  h3: ({ children }) => (
                    <h3 className="text-2xl font-semibold text-blue-400 mt-6 mb-3">
                      {children}
                    </h3>
                  ),

                  p: ({ children }) => (
                    <p className="text-gray-300 leading-8 mb-4">
                      {children}
                    </p>
                  ),

                  ul: ({ children }) => (
                    <ul className="list-disc pl-8 mb-6 text-gray-300">
                      {children}
                    </ul>
                  ),

                  li: ({ children }) => (
                    <li className="mb-2">
                      {children}
                    </li>
                  ),

                  strong: ({ children }) => (
                    <strong className="text-white font-semibold">
                      {children}
                    </strong>
                  ),
                }}
              >
                {report}
              </ReactMarkdown>

            </div>

          </div>

        </section>
      )}
    </div>
  );
}