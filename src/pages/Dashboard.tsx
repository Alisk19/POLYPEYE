import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { SearchBar } from "../components/SearchBar";

// Mock data for the table
const SESSIONS_DATA = [
  { id: "#PT-4921", date: "Oct 24, 09:30 AM", findings: "3 Polyps", findingsType: "danger", score: "9 (Excellent)", scoreType: "success", confidence: 98 },
  { id: "#PT-4922", date: "Oct 24, 10:45 AM", findings: "No Findings", findingsType: "neutral", score: "8 (Good)", scoreType: "success", confidence: 99 },
  { id: "#PT-4923", date: "Oct 24, 01:15 PM", findings: "1 Polyp", findingsType: "danger", score: "5 (Adequate)", scoreType: "warning", confidence: 84 },
  { id: "#PT-4924", date: "Oct 23, 08:00 AM", findings: "2 Polyps", findingsType: "danger", score: "7 (Good)", scoreType: "success", confidence: 92 },
  { id: "#PT-4925", date: "Oct 23, 09:30 AM", findings: "No Findings", findingsType: "neutral", score: "9 (Excellent)", scoreType: "success", confidence: 97 },
  { id: "#PT-4926", date: "Oct 23, 11:00 AM", findings: "1 Polyp", findingsType: "danger", score: "6 (Adequate)", scoreType: "warning", confidence: 88 },
  { id: "#PT-4927", date: "Oct 22, 08:30 AM", findings: "No Findings", findingsType: "neutral", score: "8 (Good)", scoreType: "success", confidence: 96 },
  { id: "#PT-4928", date: "Oct 22, 10:15 AM", findings: "4 Polyps", findingsType: "danger", score: "9 (Excellent)", scoreType: "success", confidence: 99 },
  { id: "#PT-4929", date: "Oct 22, 01:00 PM", findings: "No Findings", findingsType: "neutral", score: "7 (Good)", scoreType: "success", confidence: 94 },
  { id: "#PT-4930", date: "Oct 21, 09:00 AM", findings: "1 Polyp", findingsType: "danger", score: "8 (Good)", scoreType: "success", confidence: 91 },
  { id: "#PT-4931", date: "Oct 21, 10:30 AM", findings: "No Findings", findingsType: "neutral", score: "9 (Excellent)", scoreType: "success", confidence: 98 },
  { id: "#PT-4932", date: "Oct 21, 02:00 PM", findings: "2 Polyps", findingsType: "danger", score: "6 (Adequate)", scoreType: "warning", confidence: 85 },
];

const ITEMS_PER_PAGE = 3;

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(SESSIONS_DATA.length / ITEMS_PER_PAGE);
  
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentSessions = SESSIONS_DATA.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-body antialiased min-h-screen flex flex-col transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-surface-light dark:bg-[#1a2332] border-b border-border-light dark:border-border-dark px-6 py-4 shadow-sm">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 text-primary">
              <span className="material-symbols-outlined text-4xl">
                travel_explore
              </span>
            </div>
            <h1 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">
              POLYPEYE
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/dashboard"
              className="text-primary font-semibold text-sm"
            >
              Dashboard
            </Link>
            <Link
              to="/new-patient"
              className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium text-sm transition-colors"
            >
              Patients
            </Link>
            <Link
              to="/live-analysis"
              className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium text-sm transition-colors"
            >
              Analysis History
            </Link>
            <Link
              to="/report"
              className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium text-sm transition-colors"
            >
              Settings
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <SearchBar placeholder="Search patients..." />
            <ThemeToggle />
            <button className="hidden sm:flex items-center justify-center h-9 px-4 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-sm font-semibold transition-colors">
              Export Report
            </button>
            <div className="h-6 w-px bg-border-light dark:bg-border-dark mx-1"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-slate-900 dark:text-white text-sm font-medium">
                  Dr. Sarah Chen
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">
                  Gastroenterology
                </p>
              </div>
              <div
                className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBvnJjOU4WLfGtMXiIwEfVg-dPXTft5nF_Zmdek4faTVHXHJSgeiwIsQ0XZyhfTxb-jZkLwqa2v1zN4vtA58qOGFl4zFYm7WDCtxbZjHzjYdEy0uZE3KbIcgLPJCWiF4NeazFeTVbrnmNNGKFlLegmLfdwmDTOsov1xxJEP6NBtuYg50DSRO2XGAdpGaPcG0bQVAEz_E6frBTcr2cVDgo8eg5t0B1ZbfKezW-lVUOZw5N--o6L21GUhqMOgf2aMoA1wFWgYwgBqndo")',
                }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto p-6 md:p-8 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 text-sm">
                calendar_today
              </span>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                Last 30 Days
              </p>
            </div>
            <h2 className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">
              Inspection Quality Dashboard
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-base max-w-2xl">
              Real-time analysis metrics for AI-assisted colonoscopy sessions.
              Monitoring detection rates, procedure times, and quality scores.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-surface-light dark:bg-[#252f3f] border border-border-light dark:border-border-dark text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#2d3748] px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm">
              <span className="material-symbols-outlined text-[18px]">
                tune
              </span>
              Filter View
            </button>
            <Link
              to="/new-patient"
              className="flex items-center gap-2 bg-primary text-white hover:bg-blue-600 px-4 py-2.5 rounded-lg text-sm font-medium transition-all shadow-md shadow-primary/20"
            >
              <span className="material-symbols-outlined text-[18px]">
                add_circle
              </span>
              New Session
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-blue-600 p-6 text-white shadow-lg shadow-blue-900/10">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-9xl">
                analytics
              </span>
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <p className="text-blue-100 font-medium text-sm mb-1">
                  Overall Inspection Score
                </p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-4xl font-bold tracking-tight">94/100</h3>
                  <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">
                      trending_up
                    </span>{" "}
                    +2%
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-black/20 rounded-full h-1.5 mb-2">
                  <div
                    className="bg-white h-1.5 rounded-full"
                    style={{ width: "94%" }}
                  ></div>
                </div>
                <p className="text-xs text-blue-100 opacity-80">
                  Top 5% of department performance
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-surface-light dark:bg-[#1f2937] p-6 border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg">
                <span className="material-symbols-outlined text-primary">
                  donut_large
                </span>
              </div>
              <span className="text-success bg-success/10 px-2 py-1 rounded text-xs font-semibold">
                +0.5%
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
              Cecum Intubation Rate
            </p>
            <h3 className="text-slate-900 dark:text-white text-2xl font-bold mt-1">
              98.5%
            </h3>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-2">
              Target: &gt;95% (Exceeding)
            </p>
          </div>

          <div className="rounded-xl bg-surface-light dark:bg-[#1f2937] p-6 border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg">
                <span className="material-symbols-outlined text-purple-600 dark:text-purple-400">
                  verified_user
                </span>
              </div>
              <span className="text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-xs font-semibold">
                Stable
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
              Avg. Detection Confidence
            </p>
            <h3 className="text-slate-900 dark:text-white text-2xl font-bold mt-1">
              High
            </h3>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-2">
              Consistent across 42 procedures
            </p>
          </div>

          <div className="rounded-xl bg-surface-light dark:bg-[#1f2937] p-6 border border-border-light dark:border-border-dark shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-orange-50 dark:bg-orange-900/20 p-2 rounded-lg">
                <span className="material-symbols-outlined text-amber-500">
                  timer
                </span>
              </div>
              <span className="text-success bg-success/10 px-2 py-1 rounded text-xs font-semibold">
                -45s
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
              Avg. Withdrawal Time
            </p>
            <h3 className="text-slate-900 dark:text-white text-2xl font-bold mt-1">
              12m 30s
            </h3>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-2">
              Optimal range: 6-15 mins
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 rounded-xl bg-surface-light dark:bg-[#1f2937] border border-border-light dark:border-border-dark shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-slate-900 dark:text-white text-lg font-semibold">
                  Detection Confidence Trend
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Polyp detection rate variability over last 30 days
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <span className="size-3 rounded-full bg-primary"></span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Confidence Score
                </span>
              </div>
            </div>
            <div className="relative h-[240px] w-full flex items-end justify-between gap-1 px-2">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
                <div className="w-full border-t border-dashed border-slate-200 dark:border-slate-700"></div>
                <div className="w-full border-t border-dashed border-slate-200 dark:border-slate-700"></div>
                <div className="w-full border-t border-dashed border-slate-200 dark:border-slate-700"></div>
                <div className="w-full border-t border-dashed border-slate-200 dark:border-slate-700"></div>
              </div>

              {[60, 75, 55, 80, 85, 90, 70, 65, 82, 95].map((h, i) => (
                <div
                  key={i}
                  className="relative z-10 w-full bg-primary/10 hover:bg-primary/20 rounded-t-sm group flex flex-col justify-end transition-all"
                  style={{ height: `${h}%` }}
                >
                  <div className="bg-primary w-full h-full rounded-t-sm opacity-80 group-hover:opacity-100"></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate-400 dark:text-slate-500 font-medium px-2">
              <span>Day 1</span>
              <span>Day 10</span>
              <span>Day 20</span>
              <span>Day 30</span>
            </div>
          </div>

          <div className="rounded-xl bg-surface-light dark:bg-[#1f2937] border border-border-light dark:border-border-dark shadow-sm p-6 flex flex-col">
            <h3 className="text-slate-900 dark:text-white text-lg font-semibold mb-1">
              Findings Breakdown
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Distribution by polyp type
            </p>
            <div className="flex-1 flex flex-col justify-center gap-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600 dark:text-slate-300 font-medium flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary"></span>{" "}
                    Adenoma
                  </span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    62%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: "62%" }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600 dark:text-slate-300 font-medium flex items-center gap-2">
                    <span className="size-2 rounded-full bg-purple-500"></span>{" "}
                    Hyperplastic
                  </span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    28%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: "28%" }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600 dark:text-slate-300 font-medium flex items-center gap-2">
                    <span className="size-2 rounded-full bg-amber-500"></span>{" "}
                    Serrated
                  </span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    10%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{ width: "10%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-surface-light dark:bg-[#1f2937] border border-border-light dark:border-border-dark shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border-light dark:border-border-dark flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-slate-900 dark:text-white text-lg font-semibold">
                Recent Analysis Sessions
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Detailed logs of recent procedures
              </p>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">
                  search
                </span>
                <input
                  className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#111822] border border-border-light dark:border-border-dark rounded-lg text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:outline-none w-64"
                  placeholder="Search Patient ID..."
                  type="text"
                />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-[#1a2332] text-slate-500 dark:text-slate-400 font-medium border-b border-border-light dark:border-border-dark">
                <tr>
                  <th className="px-6 py-4">Patient ID</th>
                  <th className="px-6 py-4">Date & Time</th>
                  <th className="px-6 py-4">Findings</th>
                  <th className="px-6 py-4">Boston Bowel Prep Score</th>
                  <th className="px-6 py-4">AI Confidence</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {currentSessions.map((session) => (
                  <tr key={session.id} className="hover:bg-slate-50 dark:hover:bg-[#252f3f] transition-colors group cursor-pointer">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                      {session.id}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {session.date}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${
                        session.findingsType === 'danger' 
                          ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/30' 
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                      }`}>
                        {session.findings}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <span className={`size-2 rounded-full ${
                          session.scoreType === 'success' ? 'bg-success' : 'bg-amber-500'
                        }`}></span>
                        {session.score}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full ${
                              session.confidence >= 90 ? 'bg-primary' : 'bg-amber-500'
                            }`}
                            style={{ width: `${session.confidence}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {session.confidence}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        to="/report"
                        className="text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined">
                          visibility
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, SESSIONS_DATA.length)} of {SESSIONS_DATA.length} sessions
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm font-medium rounded-md border border-border-light dark:border-border-dark text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#2d3748] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm font-medium rounded-md border border-border-light dark:border-border-dark text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#2d3748] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
