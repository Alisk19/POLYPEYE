import React from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { SearchBar } from "../components/SearchBar";

export default function VisualCoverage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased min-h-screen flex flex-col overflow-hidden">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-surface-highlight bg-surface-dark px-6 py-3 z-20 shrink-0">
        <div className="flex items-center gap-4 text-white">
          <div className="size-8 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">
              medical_services
            </span>
          </div>
          <h2 className="text-white text-xl font-bold leading-tight tracking-tight">
            POLYPEYE
          </h2>
        </div>
        <div className="flex flex-1 justify-end items-center gap-8">
          <SearchBar placeholder="Search coverage..." />
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/dashboard"
              className="text-slate-400 hover:text-primary transition-colors text-sm font-medium leading-normal"
            >
              Dashboard
            </Link>
            <Link
              to="/live-analysis"
              className="text-white text-sm font-medium leading-normal relative after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-0.5 after:bg-primary"
            >
              Live Analysis
            </Link>
            <Link
              to="/report"
              className="text-slate-400 hover:text-primary transition-colors text-sm font-medium leading-normal"
            >
              Patient Reports
            </Link>
            <Link
              to="/dashboard"
              className="text-slate-400 hover:text-primary transition-colors text-sm font-medium leading-normal"
            >
              Settings
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-danger"></span>
            </button>
            <div className="h-8 w-[1px] bg-surface-highlight"></div>
            <div className="flex items-center gap-3">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full size-9 ring-2 ring-surface-highlight"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUW40x-E7T3oFVfqlH6zwyALdTU1AK7aGi31BYgnLkCRcwQAQzTQFzCzmsOw3QbPU5Y6jyIaf_q6ctpfNyog01Ktwi7E46zrXyIO2cM3pQeSB5CmBeTIhnSjMnzNMzKnuebxCzaPnF4RJNVkiWn4qdSndqwH2Cy_D1nlk9AuUyt4Olrx7x-4rWj4XBfJy_qy15AIpkuNeia0VmfrFgNPXNNebh4jWVBPAnsXLOaONXtSDuY2qkqNGeCMiJ_CYzXXBu8xaDV3oUKC0")',
                }}
              ></div>
              <div className="hidden lg:block text-xs">
                <p className="text-white font-semibold">Dr. S. Chen</p>
                <p className="text-slate-400">Gastroenterology</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-20 lg:w-64 bg-surface-dark border-r border-surface-highlight flex-col hidden sm:flex shrink-0">
          <div className="p-4 flex flex-col gap-2 flex-1 overflow-y-auto">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-3 pt-4">
              Current Session
            </div>
            <Link
              to="/visual-coverage"
              className="flex items-center gap-3 px-3 py-3 rounded-lg bg-primary/10 text-primary border border-primary/20"
            >
              <span className="material-symbols-outlined">analytics</span>
              <span className="hidden lg:block font-medium text-sm">
                Heatmap View
              </span>
            </Link>
            <Link
              to="/live-analysis"
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-surface-highlight hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">
                video_camera_front
              </span>
              <span className="hidden lg:block font-medium text-sm">
                Camera Feed
              </span>
            </Link>
            <Link
              to="/visual-coverage"
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-surface-highlight hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">flag</span>
              <span className="hidden lg:block font-medium text-sm">
                Markers (3)
              </span>
            </Link>
            <Link
              to="/dashboard"
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-surface-highlight hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">folder_shared</span>
              <span className="hidden lg:block font-medium text-sm">
                Patient History
              </span>
            </Link>
            <div className="mt-auto">
              <div className="bg-surface-highlight/30 rounded-xl p-4 hidden lg:block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">Procedure Time</span>
                  <span className="text-xs text-white font-mono bg-surface-highlight px-2 py-0.5 rounded">
                    14:32
                  </span>
                </div>
                <div className="w-full bg-surface-highlight rounded-full h-1.5">
                  <div
                    className="bg-success h-1.5 rounded-full"
                    style={{ width: "65%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden relative">
          <div className="h-14 border-b border-surface-highlight bg-background-dark/50 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>Analysis</span>
              <span className="material-symbols-outlined text-base">
                chevron_right
              </span>
              <span className="text-white font-medium">Visual Coverage</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
              </span>
              <span className="text-xs font-bold text-success uppercase tracking-widest">
                System Active
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="col-span-1 md:col-span-2 rounded-xl bg-surface-dark border border-surface-highlight p-5 shadow-lg">
                  <div className="flex flex-col h-full justify-between gap-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-white text-lg font-bold">
                          Total Inspection Coverage
                        </h3>
                        <p className="text-slate-400 text-sm">
                          Cumulative surface area analyzed
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-4xl font-black text-white">
                          82%
                        </span>
                        <span className="text-success text-sm font-medium block">
                          +4% in last min
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-2">
                        <span>Start</span>
                        <span>Target: 95%</span>
                        <span>Complete</span>
                      </div>
                      <div className="w-full bg-surface-highlight rounded-full h-3 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60 shadow-[0_0_10px_rgba(19,109,236,0.6)] relative"
                          style={{ width: "82%" }}
                        >
                          <div className="absolute right-0 top-0 h-full w-1 bg-white/50 animate-pulse"></div>
                        </div>
                      </div>
                      <div className="flex justify-between mt-2">
                        <span className="text-xs text-slate-500">
                          Cecum reached at 08:12
                        </span>
                        <span className="text-xs text-white">
                          18% Remaining
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-1 rounded-xl bg-surface-dark border border-surface-highlight p-5 flex flex-col justify-between shadow-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-white text-base font-bold">
                        Boston Bowel Prep
                      </h3>
                      <p className="text-slate-400 text-xs">Cleansing score</p>
                    </div>
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <span className="material-symbols-outlined">
                        water_drop
                      </span>
                    </div>
                  </div>
                  <div className="flex items-end gap-2 mt-4">
                    <span className="text-4xl font-black text-white">
                      8
                      <span className="text-xl text-slate-500 font-normal">
                        /9
                      </span>
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-success font-medium bg-success/10 px-2 py-1 rounded w-fit">
                    Excellent Preparation
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 rounded-xl bg-surface-dark border border-surface-highlight overflow-hidden flex flex-col shadow-glow">
                  <div className="p-4 border-b border-surface-highlight flex justify-between items-center bg-surface-highlight/10">
                    <h3 className="text-white font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">
                        grid_view
                      </span>
                      Colon Segment Analysis
                    </h3>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded text-xs font-medium bg-surface-highlight text-white hover:bg-slate-600">
                        2D Map
                      </button>
                      <button className="px-3 py-1 rounded text-xs font-medium bg-transparent text-slate-400 hover:text-white">
                        3D Model
                      </button>
                    </div>
                  </div>
                  <div className="relative bg-[#0b1016] flex-1 min-h-[400px] flex items-center justify-center p-6 group">
                    <div className="relative w-full max-w-2xl h-64 flex items-center justify-center">
                      <div className="absolute inset-x-0 h-24 bg-surface-highlight/20 rounded-full border border-surface-highlight/30"></div>

                      <div className="absolute left-4 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-4 border-success bg-success/10 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:scale-105 transition-transform cursor-pointer">
                        <span className="text-success font-bold text-xs">
                          Cecum
                        </span>
                        <span className="absolute -bottom-6 text-xs text-slate-500">
                          100%
                        </span>
                      </div>
                      <div className="absolute left-40 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-4 border-success bg-success/10 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
                        <span className="text-success font-bold text-xs">
                          Ascending
                        </span>
                        <span className="absolute -bottom-6 text-xs text-slate-500">
                          98%
                        </span>
                      </div>
                      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-4 border-success bg-success/10 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
                        <span className="text-success font-bold text-xs">
                          Transverse
                        </span>
                        <span className="absolute -bottom-6 text-xs text-slate-500">
                          92%
                        </span>
                      </div>
                      <div className="absolute right-40 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-4 border-dashed border-yellow-500 bg-yellow-500/10 flex items-center justify-center animate-pulse cursor-pointer">
                        <span className="text-yellow-500 font-bold text-xs">
                          Descending
                        </span>
                        <span className="absolute -bottom-6 text-xs text-slate-500">
                          Processing...
                        </span>
                      </div>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-4 border-danger bg-danger/10 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.4)] relative cursor-pointer z-10">
                        <div className="absolute -top-3 -right-3 bg-danger text-white rounded-full p-1 shadow-lg animate-bounce">
                          <span className="material-symbols-outlined text-sm block">
                            priority_high
                          </span>
                        </div>
                        <span className="text-danger font-bold text-xs">
                          Rectosigmoid
                        </span>
                        <span className="absolute -bottom-6 text-xs text-slate-500">
                          15%
                        </span>
                      </div>

                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        style={{ zIndex: -1 }}
                      >
                        <line
                          stroke="#233348"
                          strokeDasharray="4 4"
                          strokeWidth="2"
                          x1="10%"
                          x2="90%"
                          y1="50%"
                          y2="50%"
                        ></line>
                      </svg>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-success"></div>
                        <span className="text-xs text-slate-400">
                          Inspected (&gt;90%)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span className="text-xs text-slate-400">
                          Processing
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-danger"></div>
                        <span className="text-xs text-slate-400">
                          Uninspected Area
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="rounded-xl bg-gradient-to-b from-surface-highlight to-surface-dark border border-l-4 border-l-danger border-y-surface-highlight border-r-surface-highlight p-5 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                      <span className="material-symbols-outlined text-9xl">
                        warning
                      </span>
                    </div>
                    <div className="flex flex-col gap-3 relative z-10">
                      <div className="flex items-center gap-2 text-danger mb-1">
                        <span className="material-symbols-outlined animate-pulse">
                          sensors
                        </span>
                        <h4 className="text-sm font-bold uppercase tracking-wider">
                          AI Alert Active
                        </h4>
                      </div>
                      <h3 className="text-white text-lg font-bold leading-tight">
                        Uninspected Region Detected
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Distal segment requires additional attention. AI
                        detected a potential blind spot (approx 12cm) in the
                        latest pass.
                      </p>
                      <div className="mt-2 bg-black/40 rounded-lg p-3 border border-white/5">
                        <div className="flex gap-3">
                          <div
                            className="w-16 h-16 rounded bg-cover bg-center shrink-0 border border-white/10"
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0ZfM-qp-u__VMMRm2kLxwQiH5UXLSCqkKlWbXBDrfHbmM0hSuwqqNtu5LeqWEDfxcBHTlDBfA9ZK1KaBnJWJ30hCoiT-KohcY4xGpcPXrmdlUhr_EJZmZxuwukBmeJbac-GKsJPxWFQhh95oP7DXt0y7_ndSca9MsFQoztNNHT78WBgClETTx5NZkd6w-4pauWLlbdY29D4DbiEdGE-AorbUStFK2axqaDGv_MKKvcV69LZU6c3SeTHQtkDdjdeayxE8auyjqGuA")',
                            }}
                          ></div>
                          <div className="flex flex-col justify-center">
                            <span className="text-xs text-slate-400 block">
                              Snapshot ID: #8821
                            </span>
                            <span className="text-xs text-white font-mono block">
                              Timestamp: 14:31:05
                            </span>
                          </div>
                        </div>
                      </div>
                      <button className="mt-2 flex items-center justify-center gap-2 w-full bg-surface-highlight hover:bg-slate-600 text-white text-sm font-medium py-2 rounded-lg transition-colors border border-white/5">
                        <span>Navigate to Region</span>
                        <span className="material-symbols-outlined text-sm">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl bg-surface-dark border border-surface-highlight flex flex-col overflow-hidden h-full min-h-[250px]">
                    <div className="p-3 border-b border-surface-highlight flex justify-between items-center bg-surface-highlight/10">
                      <h3 className="text-white text-sm font-bold">
                        Live Endoscope Feed
                      </h3>
                      <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                    </div>
                    <div className="flex-1 bg-black relative group">
                      <div
                        className="absolute inset-0 bg-center bg-cover opacity-80"
                        style={{
                          backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCnt_WRucrKZwFa3xssZo7SGFoNF8vuLRzUYRWH0DycgC1_PKCGjcd9jVJ6DBGYUT5XwKxSoLtTQSwHpKXjeeMZbHm6vrar2Aj2BfKXlHfb2zfCz7q7g4UHez4uUSUVRbj5CrgG6xGOrr0OIfj85PrwTWsO5YGj1YQHyctuTJxXa3tvuTwCDZW1mfb_JRYjGqnX4zN_6Ym2aZ_6O8v44dSFD9OQDjnOAuBXWnOlGjxxVuZCkqI3DrLhMziiRCXpYt1I4fnsynqcMPc")',
                        }}
                      ></div>
                      <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-xs text-green-400 bg-black/50 px-1">
                            ISO 800
                          </span>
                          <span className="font-mono text-xs text-green-400 bg-black/50 px-1">
                            NBI: ON
                          </span>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-white/30 rounded-full flex items-center justify-center">
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                        </div>
                        <div className="flex justify-center">
                          <button className="pointer-events-auto bg-primary/90 hover:bg-primary text-white text-xs px-4 py-1.5 rounded-full backdrop-blur-sm transition-transform hover:scale-105 shadow-lg">
                            Enlarge View
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-surface-dark border border-surface-highlight overflow-hidden">
                <div className="p-4 border-b border-surface-highlight flex items-center gap-3">
                  <h3 className="text-white text-sm font-bold">
                    Procedure Log
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-primary">
                    LIVE UPDATES
                  </span>
                </div>
                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-surface-highlight/30 text-xs uppercase text-slate-300">
                      <tr>
                        <th className="px-6 py-3 font-medium">Time</th>
                        <th className="px-6 py-3 font-medium">Event</th>
                        <th className="px-6 py-3 font-medium">Segment</th>
                        <th className="px-6 py-3 font-medium text-right">
                          Confidence
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-highlight/50">
                      <tr className="hover:bg-surface-highlight/10 transition-colors">
                        <td className="px-6 py-3 font-mono text-slate-300">
                          14:31:45
                        </td>
                        <td className="px-6 py-3 text-white font-medium">
                          Retroflexion Maneuver
                        </td>
                        <td className="px-6 py-3">Rectosigmoid</td>
                        <td className="px-6 py-3 text-right text-success">
                          98%
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-highlight/10 transition-colors bg-danger/5">
                        <td className="px-6 py-3 font-mono text-slate-300">
                          14:31:05
                        </td>
                        <td className="px-6 py-3 text-white font-medium flex items-center gap-2">
                          <span className="material-symbols-outlined text-danger text-base">
                            warning
                          </span>
                          Blind Spot Detected
                        </td>
                        <td className="px-6 py-3">Rectosigmoid</td>
                        <td className="px-6 py-3 text-right text-danger">
                          High Priority
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-highlight/10 transition-colors">
                        <td className="px-6 py-3 font-mono text-slate-300">
                          14:28:12
                        </td>
                        <td className="px-6 py-3 text-white font-medium">
                          Polyp Detected (Hyperplastic)
                        </td>
                        <td className="px-6 py-3">Descending</td>
                        <td className="px-6 py-3 text-right text-yellow-500">
                          84%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
