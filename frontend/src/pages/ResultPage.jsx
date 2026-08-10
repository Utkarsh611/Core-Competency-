import { useEffect, useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import Header from "../components/Header";
import { useUserId } from "../lib/useUserId";
import { fetchAllTotals, predictSuitableJobs } from "../lib/api";

export default function ResultPage() {
  const userId = useUserId();
  const [rows, setRows] = useState(null);
  const [loading, setLoading] = useState(true);
  const contentRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const totals = await fetchAllTotals(userId);
      // Match the original result.ejs behavior: sort scores descending
      // BEFORE sending them to the prediction API, not just for display.
      const sorted = [...totals].sort((a, b) => b.score - a.score);

      let withJobs = sorted.map((row) => ({ ...row, suitableJob: "N/A" }));
      if (!cancelled) setRows(withJobs);

      try {
        const topJobs = await predictSuitableJobs(sorted.map((r) => r.score));
        withJobs = sorted.map((row, i) => ({
          ...row,
          suitableJob: topJobs[i] || "N/A",
        }));
        if (!cancelled) setRows(withJobs);
      } catch (err) {
        console.error("Error fetching job predictions:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const handleDownload = () => {
    if (contentRef.current) {
      html2pdf().from(contentRef.current).save("Skills_Custom_List.pdf");
    }
  };

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-3 py-6 sm:px-4 sm:py-8 lg:max-w-5xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">
            Skills Custom List
          </h1>
          <button
            type="button"
            onClick={handleDownload}
            disabled={!rows}
            className="w-full rounded-full bg-brand-teal px-6 py-2 font-semibold text-white transition hover:bg-brand-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            Download
          </button>
        </div>

        <div
          ref={contentRef}
          id="content"
          className="overflow-x-auto rounded-2xl bg-white p-2 shadow-sm ring-1 ring-black/5 sm:p-4"
        >
          <table className="w-full min-w-[480px] text-left">
            <thead>
              <tr className="border-b border-brand-surface text-sm uppercase tracking-wide text-brand-navy-light">
                <th scope="col" className="px-4 py-3">Skill Covered</th>
                <th scope="col" className="px-4 py-3">Total Score</th>
                <th scope="col" className="px-4 py-3">Suitable Jobs</th>
              </tr>
            </thead>
            <tbody>
              {(rows ?? []).map((row, i) => (
                <tr
                  key={row.skill}
                  className={`border-b border-brand-surface/60 transition hover:bg-brand-bg ${
                    i % 2 === 1 ? "bg-brand-bg/50" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-medium text-brand-navy">{row.skill}</td>
                  <td className="px-4 py-3">{row.score}</td>
                  <td className="px-4 py-3">
                    {loading ? (
                      <span className="inline-flex items-center gap-2 text-brand-navy-light">
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 animate-spin rounded-full border-2 border-brand-surface border-t-brand-teal"
                        />
                        Predicting…
                      </span>
                    ) : (
                      row.suitableJob
                    )}
                  </td>
                </tr>
              ))}
              {loading && !rows && (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-center text-brand-navy-light">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin rounded-full border-2 border-brand-surface border-t-brand-teal"
                      />
                      Loading your results…
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
