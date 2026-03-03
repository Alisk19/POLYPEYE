import React from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { SearchBar } from "../components/SearchBar";

export default function LiveAnalysis() {
  return (
    <div className="bg-bg-main font-display text-text-main min-h-screen flex flex-col overflow-hidden selection:bg-primary selection:text-black">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-border-dark px-6 py-3 bg-bg-panel shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div className="size-8 text-primary flex items-center justify-center drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">
            <span className="material-symbols-outlined !text-3xl">
              medical_services
            </span>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
            POLYPEYE{" "}
            <span className="text-text-muted font-normal">| AI Assistant</span>
          </h2>
        </div>
        <div className="flex flex-1 justify-end gap-8 items-center">
          <SearchBar placeholder="Search analysis..." />
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/live-analysis"
              className="text-primary font-medium text-sm leading-normal border-b-2 border-primary pb-0.5 drop-shadow-[0_0_5px_rgba(0,240,255,0.4)]"
            >
              Live Analysis
            </Link>
            <Link
              to="/dashboard"
              className="text-text-muted text-sm font-medium leading-normal hover:text-white transition-colors"
            >
              Patient Records
            </Link>
            <Link
              to="/report"
              className="text-text-muted text-sm font-medium leading-normal hover:text-white transition-colors"
            >
              Reports
            </Link>
            <Link
              to="/dashboard"
              className="text-text-muted text-sm font-medium leading-normal hover:text-white transition-colors"
            >
              Settings
            </Link>
          </nav>
          <div className="h-6 w-px bg-border-dark mx-2"></div>
          <ThemeToggle />
          <Link
            to="/visual-coverage"
            className="flex items-center justify-center rounded-lg h-9 px-4 bg-red-900/40 hover:bg-red-900/60 border border-red-700/50 text-red-200 text-sm font-bold leading-normal tracking-[0.015em] transition-colors shadow-glow-red"
          >
            <span className="truncate">End Procedure</span>
          </Link>
          <div
            className="bg-center bg-no-repeat bg-cover rounded-full size-9 border border-border-dark"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDrmAKWq36sS7exma_K6JxVlb5qTfJfL-3vyNDLfv9y36I4VtsJL4MZt_d3WG3pKQ6l6hQa9nTMkInJdiVw_Usl3EpO0iEMrgt9tHEzHLC-8QO0FuaLZSxBJLBZUWqgITaYoGlZ-zrsXvrxTGzDVbvRsJsobhbEWYienGvJYjk_HIHWqEWOh3fFGlAnruc8XaDTUpVF8ynrSJQXyQFlnxal7LJvh0Fab083pnSSA9spzZcEWJgJYtC6wYEj8gF68hXxJJXBbXOUhgY")',
            }}
          ></div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <section className="flex-1 flex flex-col min-w-0 bg-black relative border-r border-border-dark">
          <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start pointer-events-none">
            <div className="bg-black/80 backdrop-blur-md text-white px-4 py-2 rounded-lg border border-white/10 shadow-lg pointer-events-auto flex items-center gap-4">
              <div>
                <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">
                  Patient
                </p>
                <p className="text-sm font-medium text-white">
                  Marshall, David #48291-B
                </p>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div>
                <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">
                  Procedure
                </p>
                <p className="text-sm font-medium text-white">
                  Colonoscopy (Screening)
                </p>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div>
                <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">
                  Room
                </p>
                <p className="text-sm font-medium text-white">Endo Suite 304</p>
              </div>
            </div>
            <div className="bg-red-900/80 border border-red-500/50 backdrop-blur-sm text-red-100 px-3 py-1.5 rounded-md shadow-glow-red flex items-center gap-2 animate-pulse pointer-events-auto">
              <div className="size-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(255,42,42,0.8)]"></div>
              <span className="text-xs font-bold uppercase tracking-wider">
                Live Feed
              </span>
            </div>
          </div>

          <div className="flex-1 relative flex items-center justify-center bg-black overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-70 grayscale-[20%]"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAQv2AsYgEkabefS7e82tiXCIMZ2ZuI51GbabT_OkR_PWkcqItzWNHu3ud2EA-3eLnwUMbtuaM5VoOG7wvouxHKXOALdtYCONpZkS6YQAOOPxr8L1NkT1uU2sBxRAA3-cLDdo5RzF66_IFvVbKCWOcXiulZ0iE6KsLG6MyFqIP3j_1hBLhJlVQ06iq0XG6frc5ZjEK9ye45AdLOiuNardY2tr-binZnf6O0ronIo768nwJtq91PzvdB5yTDMthFUS5EqSP1CjaSerI")',
              }}
            ></div>
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 border-2 border-primary rounded shadow-[0_0_30px_rgba(0,240,255,0.25)] flex flex-col justify-between p-2 backdrop-brightness-110">
              <div className="self-start bg-primary/90 text-black text-xs font-bold px-2 py-1 rounded-sm shadow-sm flex items-center gap-1">
                <span className="material-symbols-outlined !text-[14px]">
                  warning
                </span>
                Polyp Detected (98%)
              </div>
              <div className="self-end">
                <span className="material-symbols-outlined text-primary drop-shadow-[0_0_10px_rgba(0,240,255,0.8)] !text-4xl animate-bounce">
                  stat_3
                </span>
              </div>
            </div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <button className="text-white hover:text-primary transition-colors">
                <span className="material-symbols-outlined">skip_previous</span>
              </button>
              <button className="text-white hover:text-primary transition-colors">
                <span className="material-symbols-outlined !text-4xl">
                  pause_circle
                </span>
              </button>
              <button className="text-white hover:text-primary transition-colors">
                <span className="material-symbols-outlined">skip_next</span>
              </button>
              <div className="w-px h-6 bg-white/20 mx-2"></div>
              <button className="text-white hover:text-primary transition-colors">
                <span className="material-symbols-outlined">
                  screenshot_monitor
                </span>
              </button>
              <button className="text-white hover:text-primary transition-colors">
                <span className="material-symbols-outlined">videocam_off</span>
              </button>
            </div>
          </div>

          <div className="h-14 bg-bg-panel border-t border-border-dark flex items-center px-6 justify-between shrink-0">
            <div className="flex items-center gap-4 w-full max-w-xl">
              <span className="text-xs text-primary font-mono drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]">
                00:14:23
              </span>
              <div className="flex-1 h-1 bg-gray-800 rounded-full relative cursor-pointer group">
                <div className="absolute left-0 top-0 bottom-0 w-[35%] bg-primary shadow-[0_0_10px_rgba(0,240,255,0.6)] rounded-full"></div>
                <div className="absolute left-[35%] top-1/2 -translate-y-1/2 size-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div
                  className="absolute left-[12%] top-1/2 -translate-y-1/2 size-1.5 bg-yellow-400 shadow-[0_0_5px_rgba(250,204,21,0.8)] rounded-full"
                  title="Detection"
                ></div>
                <div
                  className="absolute left-[28%] top-1/2 -translate-y-1/2 size-1.5 bg-yellow-400 shadow-[0_0_5px_rgba(250,204,21,0.8)] rounded-full"
                  title="Detection"
                ></div>
              </div>
              <span className="text-xs text-text-muted font-mono">
                --:--:--
              </span>
            </div>
            <div className="flex items-center gap-4 text-text-muted">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-secondary shadow-glow-green animate-pulse"></span>
                <span className="text-xs font-medium text-secondary">
                  System Online
                </span>
              </div>
              <div className="text-xs px-2 py-1 bg-bg-surface rounded border border-border-dark text-gray-400">
                HD 1080p 60fps
              </div>
            </div>
          </div>
        </section>

        <aside className="w-96 bg-bg-panel border-l border-border-dark flex flex-col shrink-0 z-10 shadow-xl">
          <div className="p-5 border-b border-border-dark">
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary !text-lg">
                analytics
              </span>
              Real-time Analysis
            </h3>
            <div className="flex items-center justify-between bg-bg-surface p-4 rounded-xl border border-border-dark shadow-sm">
              <div className="flex flex-col">
                <span className="text-xs text-text-muted font-medium mb-1">
                  Inspection Quality
                </span>
                <span className="text-3xl font-bold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
                  98
                  <span className="text-sm text-gray-500 font-normal ml-1">
                    /100
                  </span>
                </span>
                <div className="flex items-center gap-1 mt-1 text-secondary text-xs font-bold drop-shadow-[0_0_5px_rgba(0,255,157,0.3)]">
                  <span className="material-symbols-outlined !text-sm">
                    trending_up
                  </span>
                  <span>+2% vs Avg</span>
                </div>
              </div>
              <div className="relative size-16 flex items-center justify-center">
                <svg
                  className="size-full -rotate-90 transform"
                  viewBox="0 0 36 36"
                >
                  <path
                    className="text-gray-800"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  ></path>
                  <path
                    className="text-secondary drop-shadow-[0_0_4px_rgba(0,255,157,0.5)]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="98, 100"
                    strokeLinecap="round"
                    strokeWidth="3"
                  ></path>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary !text-2xl drop-shadow-[0_0_5px_rgba(0,255,157,0.6)]">
                    check_circle
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-gray-400">Withdrawal Speed</span>
                <span className="text-secondary font-medium tracking-wide">
                  OPTIMAL
                </span>
              </div>
              <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[65%] rounded-full shadow-[0_0_8px_rgba(0,255,157,0.6)]"></div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            <div className="sticky top-0 bg-bg-panel/95 backdrop-blur px-5 py-3 z-10 flex justify-between items-center border-b border-border-dark mb-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">
                Detection Log
              </h4>
              <span className="text-[10px] bg-primary/20 border border-primary/30 text-primary px-2 py-0.5 rounded-full font-bold shadow-glow-blue">
                3 DETECTED
              </span>
            </div>
            <div className="px-5 pb-4 space-y-3">
              <div className="p-3 bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary border-t border-b border-r border-primary/20 rounded-r-lg relative overflow-hidden group hover:bg-primary/15 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary text-black text-[9px] font-black px-1.5 py-0.5 rounded-sm">
                      LIVE
                    </span>
                    <span className="text-white text-sm font-semibold tracking-wide">
                      Polyp Detected
                    </span>
                  </div>
                  <span className="text-[10px] text-primary font-mono">
                    Now
                  </span>
                </div>
                <div className="flex gap-3">
                  <div
                    className="size-16 rounded bg-black bg-cover bg-center shrink-0 border border-primary/40 shadow-[0_0_10px_rgba(0,240,255,0.1)]"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB0lqosnyvIjURF7PDguXIOJ95xT4eF17wkp3Hfl6dt3YAEJZyTV2sGTZI7ueGi31haaaNBK-g08R4jjPKCUHrCatVLZCqjVpMFrdrdHumaHN1hYBKgMRXumQJcunVFP5TSI3cMkqp8CQulUJjwkSoc-dGe2AxvuS06sewmZ6WVWIVin42UOoZ4HYOYsPsnqhK9PyeVyJt77ncc06iHvJ86PdUdpuPG9E-d7ydbOGPYE7twpkCeEEpDXtYW_M_NJC3n-Al55I3QlM0")',
                    }}
                  ></div>
                  <div className="flex flex-col justify-center">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">
                      Confidence
                    </div>
                    <div className="text-xl font-bold text-primary drop-shadow-[0_0_5px_rgba(0,240,255,0.6)]">
                      98%
                    </div>
                    <div className="text-[10px] text-gray-300 mt-1">
                      Adenoma (Predicted)
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-bg-surface border border-border-dark rounded-lg hover:border-gray-500 transition-colors cursor-pointer opacity-80 hover:opacity-100">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-200 text-sm font-medium">
                      Possible Lesion
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">
                    00:12:45
                  </span>
                </div>
                <div className="flex gap-3">
                  <div
                    className="size-12 rounded bg-black bg-cover bg-center shrink-0 border border-border-dark opacity-60"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBSZHdSCOztI57LqyIVE1k9NcIpSwPoWiczHHtQg7JvpStRJDDc4kxAH3Ww7VUJGZIHTanKq2KXOB6KiTEla6KvMEsQYYJcbJeVuJUyPQdwwEa4RpL-SleDCKPDsAcLUWu1QvUG_hv8H7pFjAHm9NezORNOBOENIKwAoS2drW7Z1KLiHlX92TeCwDK_LQj_NIomnU5vrCjieluxw5l_Sdw7pDpbsc-yUovTDUKSCQ-xlkSzqPF_ZlNVXg5nPNU8KseJp5RJF1lpNVI")',
                    }}
                  ></div>
                  <div className="flex flex-col justify-center">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide">
                      Confidence
                    </div>
                    <div className="text-sm font-bold text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.4)]">
                      72%
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-bg-surface border border-border-dark rounded-lg hover:border-gray-500 transition-colors cursor-pointer opacity-80 hover:opacity-100">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-200 text-sm font-medium">
                      Polyp Detected
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">
                    00:05:22
                  </span>
                </div>
                <div className="flex gap-3">
                  <div
                    className="size-12 rounded bg-black bg-cover bg-center shrink-0 border border-border-dark opacity-60"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBMTHPihPuGg4DsdSyV6G16fxaMECbfNXE5kPSWCZdV7pEpp2J8opqG3xXCXwZR172N3PuGVofYsJz2ZOrP52iyXbg8f3y4_rx0alAbu_heUUteQ_GMOinqMwEksK8HsUGfEsbj_5GHW5NPPYBykZ-JR_nIS6DVc3fsrPDIPcIaa5qCvnjf6xBRLg4pF7v81GsicATWe5IIlNsHiJPFX9PWozL8e-xDBIchTwfvvOLamWStk1XEa_UOk2J2ZmrB2X9XiRGa5ylZ6SU")',
                    }}
                  ></div>
                  <div className="flex flex-col justify-center">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide">
                      Confidence
                    </div>
                    <div className="text-sm font-bold text-secondary drop-shadow-[0_0_5px_rgba(0,255,157,0.4)]">
                      94%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-bg-panel border-t border-border-dark mt-auto z-20">
            <div className="grid grid-cols-4 gap-2 mb-4">
              <button className="flex flex-col items-center justify-center p-2 rounded-lg bg-bg-surface border border-border-dark hover:bg-gray-800 hover:border-gray-600 transition-all group">
                <span className="material-symbols-outlined mb-1 text-gray-400 group-hover:text-white !text-xl">
                  camera_alt
                </span>
                <span className="text-[10px] font-medium text-gray-500 group-hover:text-gray-300">
                  Snap
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-lg bg-bg-surface border border-border-dark hover:bg-gray-800 hover:border-gray-600 transition-all group">
                <span className="material-symbols-outlined mb-1 text-gray-400 group-hover:text-white !text-xl">
                  flag
                </span>
                <span className="text-[10px] font-medium text-gray-500 group-hover:text-gray-300">
                  Mark
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-lg bg-bg-surface border border-border-dark hover:bg-gray-800 hover:border-gray-600 transition-all group">
                <span className="material-symbols-outlined mb-1 text-gray-400 group-hover:text-white !text-xl">
                  mic
                </span>
                <span className="text-[10px] font-medium text-gray-500 group-hover:text-gray-300">
                  Voice
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-lg bg-bg-surface border border-border-dark hover:bg-gray-800 hover:border-gray-600 transition-all group">
                <span className="material-symbols-outlined mb-1 text-gray-400 group-hover:text-white !text-xl">
                  settings
                </span>
                <span className="text-[10px] font-medium text-gray-500 group-hover:text-gray-300">
                  Config
                </span>
              </button>
            </div>
            <div className="flex items-start gap-2 p-3 rounded bg-blue-900/10 border border-blue-500/20">
              <span className="material-symbols-outlined text-primary !text-sm mt-0.5">
                info
              </span>
              <p className="text-[10px] text-gray-400 leading-snug">
                AI suggestions are for assistance only. Clinical judgment
                required.
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
