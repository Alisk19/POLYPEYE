import React from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { SearchBar } from "../components/SearchBar";

export default function ProcedureReport() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-text-main antialiased min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-[#233348] bg-white dark:bg-[#111822] px-10 py-3 shadow-sm">
        <div className="flex items-center gap-4 text-slate-900 dark:text-white">
          <div className="size-8 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">
              medical_services
            </span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
            POLYPEYE{" "}
            <span className="text-primary font-normal">AI Assistant</span>
          </h2>
        </div>
        <div className="flex flex-1 justify-end gap-8">
          <SearchBar placeholder="Search reports..." />
          <nav className="flex items-center gap-9 hidden md:flex">
            <Link
              to="/dashboard"
              className="text-slate-600 dark:text-text-muted hover:text-primary dark:hover:text-white text-sm font-medium leading-normal transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/new-patient"
              className="text-slate-600 dark:text-text-muted hover:text-primary dark:hover:text-white text-sm font-medium leading-normal transition-colors"
            >
              Patients
            </Link>
            <Link
              to="/report"
              className="text-primary dark:text-white text-sm font-medium leading-normal"
            >
              Reports
            </Link>
            <Link
              to="/dashboard"
              className="text-slate-600 dark:text-text-muted hover:text-primary dark:hover:text-white text-sm font-medium leading-normal transition-colors"
            >
              Settings
            </Link>
          </nav>
          <div className="flex gap-3 items-center">
            <ThemeToggle />
            <button className="flex items-center justify-center rounded-lg h-9 px-3 text-slate-600 dark:text-text-muted hover:bg-slate-100 dark:hover:bg-[#233348] transition-colors">
              <span className="material-symbols-outlined text-[20px]">
                help
              </span>
            </button>
            <button className="flex items-center justify-center rounded-lg h-9 px-3 text-slate-600 dark:text-text-muted hover:bg-slate-100 dark:hover:bg-[#233348] transition-colors">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            <div className="h-6 w-px bg-slate-200 dark:bg-[#233348] mx-1"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 border-2 border-transparent group-hover:border-primary transition-all"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAGCKkbxkhVt_ip5GHJmHByejHTQBaTuI9LmNOrXqAfDIsEPzwy4-AjqrH9GMwekHFNkF8hlfUjGKOGu-wgi-Ltn5gvs1WacIKWS-CCnvlb8jH0xX1vcM_wMi7xJ7nc-cRn5lP3zWhtEY2vtll4Tkg1euBRPh5Qv71_XSr9DQe_B6wBjcfXxv4HEjFs_9kv_-a6HB-7cBnFC6sOZGPNIAid_ihLqHumIAZQXhLQeEjgNPlQXphPHKVDEotWJnsM6mn7YJ1yDp91am8")',
                }}
              ></div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  Dr. Sarah Jensen
                </p>
                <p className="text-[10px] text-slate-500 dark:text-text-muted">
                  Gastroenterology
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex justify-center py-8 px-4 sm:px-8">
        <div className="flex flex-col max-w-[1100px] w-full gap-6">
          <div className="bg-white dark:bg-[#192433] rounded-xl border border-slate-200 dark:border-[#324867] p-6 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                    COMPLETED
                  </span>
                  <p className="text-slate-500 dark:text-text-muted text-sm font-medium">
                    Oct 26, 2023 • 10:45 AM
                  </p>
                </div>
                <h1 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-[-0.02em]">
                  Procedure Report: #PR-2023-8492
                </h1>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-1">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">
                      person
                    </span>
                    <span className="text-slate-600 dark:text-text-muted text-sm">
                      Patient:{" "}
                      <span className="text-slate-900 dark:text-white font-medium">
                        John Doe
                      </span>{" "}
                      (M, 58)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">
                      calendar_month
                    </span>
                    <span className="text-slate-600 dark:text-text-muted text-sm">
                      DOB:{" "}
                      <span className="text-slate-900 dark:text-white font-medium">
                        1965-04-12
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">
                      id_card
                    </span>
                    <span className="text-slate-600 dark:text-text-muted text-sm">
                      MRN:{" "}
                      <span className="text-slate-900 dark:text-white font-medium">
                        9938210
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none h-10 px-5 rounded-lg border border-slate-300 dark:border-[#324867] text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-[#233348] text-sm font-bold flex items-center justify-center gap-2 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    print
                  </span>
                  <span>Print</span>
                </button>
                <button className="flex-1 md:flex-none h-10 px-5 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/25 flex items-center justify-center gap-2 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    download
                  </span>
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-[#324867] bg-white dark:bg-[#192433] p-6 shadow-sm transition-all hover:border-primary/50">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">
                  coronavirus
                </span>
              </div>
              <div className="flex flex-col gap-1 relative z-10">
                <p className="text-slate-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">
                  Suspected Polyps
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-slate-900 dark:text-white text-4xl font-bold">
                    3
                  </p>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">
                    Detected
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-[#111822] rounded-full h-1.5 mt-3">
                  <div
                    className="bg-primary h-1.5 rounded-full"
                    style={{ width: "30%" }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-[#324867] bg-white dark:bg-[#192433] p-6 shadow-sm transition-all hover:border-primary/50">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-emerald-500">
                  check_circle
                </span>
              </div>
              <div className="flex flex-col gap-1 relative z-10">
                <p className="text-slate-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">
                  Inspection Score
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-slate-900 dark:text-white text-4xl font-bold">
                    92
                  </p>
                  <span className="text-sm font-medium text-slate-400">
                    / 100
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-[#111822] rounded-full h-1.5 mt-3">
                  <div
                    className="bg-emerald-500 h-1.5 rounded-full"
                    style={{ width: "92%" }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-[#324867] bg-white dark:bg-[#192433] p-6 shadow-sm transition-all hover:border-primary/50">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-blue-500">
                  pie_chart
                </span>
              </div>
              <div className="flex flex-col gap-1 relative z-10">
                <p className="text-slate-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">
                  Cecum Coverage
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-slate-900 dark:text-white text-4xl font-bold">
                    98.5
                  </p>
                  <span className="text-sm font-medium text-slate-400">%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-[#111822] rounded-full h-1.5 mt-3">
                  <div
                    className="bg-blue-500 h-1.5 rounded-full"
                    style={{ width: "98.5%" }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-[#324867] bg-white dark:bg-[#192433] p-6 shadow-sm transition-all hover:border-primary/50">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-amber-500">
                  warning
                </span>
              </div>
              <div className="flex flex-col gap-1 relative z-10">
                <p className="text-slate-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">
                  Miss-Risk Level
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-slate-900 dark:text-white text-4xl font-bold">
                    Low
                  </p>
                  <span className="material-symbols-outlined text-emerald-500 text-2xl">
                    shield
                  </span>
                </div>
                <div className="flex gap-1 mt-4">
                  <div className="flex-1 h-1.5 rounded-full bg-emerald-500"></div>
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-[#111822]"></div>
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 dark:bg-[#111822]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight">
                Detailed Findings
              </h2>
              <div className="flex gap-2">
                <button className="flex items-center justify-center size-8 rounded hover:bg-slate-200 dark:hover:bg-[#233348] text-slate-500 dark:text-text-muted transition-colors">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <button className="flex items-center justify-center size-8 rounded hover:bg-slate-200 dark:hover:bg-[#233348] text-slate-500 dark:text-text-muted transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>
            <div className="w-full overflow-hidden rounded-xl border border-slate-200 dark:border-[#324867] bg-white dark:bg-[#111822] shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-[#192433] border-b border-slate-200 dark:border-[#324867]">
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-text-muted w-24">
                        Time
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-text-muted">
                        Location
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-text-muted">
                        Classification
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-text-muted">
                        Size
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-text-muted w-48">
                        AI Confidence
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-text-muted text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-[#324867]">
                    <tr className="hover:bg-slate-50 dark:hover:bg-[#1a2636] transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">
                        10:04 AM
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-text-muted">
                        Ascending Colon
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                          <span className="size-1.5 rounded-full bg-rose-500"></span>
                          Adenoma
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-text-muted">
                        4 mm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-[#324867]">
                            <div
                              className="h-1.5 rounded-full bg-primary"
                              style={{ width: "94%" }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-slate-700 dark:text-white">
                            94%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button className="text-primary hover:text-primary/80 text-sm font-medium hover:underline">
                          Review Image
                        </button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-[#1a2636] transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">
                        10:15 AM
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-text-muted">
                        Transverse Colon
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                          <span className="size-1.5 rounded-full bg-amber-500"></span>
                          Hyperplastic
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-text-muted">
                        2 mm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-[#324867]">
                            <div
                              className="h-1.5 rounded-full bg-amber-500"
                              style={{ width: "88%" }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-slate-700 dark:text-white">
                            88%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button className="text-primary hover:text-primary/80 text-sm font-medium hover:underline">
                          Review Image
                        </button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-[#1a2636] transition-colors group">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">
                        10:22 AM
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-text-muted">
                        Sigmoid Colon
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                          <span className="size-1.5 rounded-full bg-rose-500"></span>
                          Adenoma
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-text-muted">
                        6 mm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-[#324867]">
                            <div
                              className="h-1.5 rounded-full bg-primary"
                              style={{ width: "97%" }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-slate-700 dark:text-white">
                            97%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button className="text-primary hover:text-primary/80 text-sm font-medium hover:underline">
                          Review Image
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between px-6 py-3 bg-slate-50 dark:bg-[#192433] border-t border-slate-200 dark:border-[#324867]">
                <p className="text-xs text-slate-500 dark:text-text-muted">
                  Showing 3 of 3 findings
                </p>
                <div className="flex gap-2">
                  <button
                    className="p-1 rounded hover:bg-slate-200 dark:hover:bg-[#233348] text-slate-400 dark:text-text-muted disabled:opacity-50"
                    disabled
                  >
                    <span className="material-symbols-outlined text-sm">
                      chevron_left
                    </span>
                  </button>
                  <button
                    className="p-1 rounded hover:bg-slate-200 dark:hover:bg-[#233348] text-slate-400 dark:text-text-muted disabled:opacity-50"
                    disabled
                  >
                    <span className="material-symbols-outlined text-sm">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#192433] rounded-xl border border-slate-200 dark:border-[#324867] p-6 shadow-sm mb-10">
            <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-4">
              Physician Notes
            </h3>
            <div className="relative">
              <textarea
                className="w-full bg-slate-50 dark:bg-[#111822] text-slate-900 dark:text-white border border-slate-200 dark:border-[#324867] rounded-lg p-4 h-32 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none placeholder-slate-400 dark:placeholder-[#556987]"
                placeholder="Add procedure notes or additional observations here..."
              ></textarea>
              <div className="absolute bottom-3 right-3">
                <button className="px-4 py-1.5 bg-slate-200 dark:bg-[#233348] hover:bg-slate-300 dark:hover:bg-[#324867] text-slate-700 dark:text-white text-xs font-bold rounded transition-colors">
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
