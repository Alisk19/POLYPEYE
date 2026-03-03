import React from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";
import { SearchBar } from "../components/SearchBar";

export default function NewPatient() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased overflow-hidden">
      <div className="flex h-screen w-full overflow-hidden">
        <aside className="flex w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-background-dark hidden lg:flex">
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 rounded-lg bg-slate-50 dark:bg-surface-dark p-3">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD1rs9zFT7wQOAcN1PoHyuSEpnbj5Ks3AzEpctVTmSmmI0qOa3kJnz3j5Svb-Lir8gKoUAZ-NEMuS5mQPaAF0g3H8RkdWABzX5S9vEwdoR0otOijMlFA38vUyhJ27cjvqG2LbIO-aDP_oVq6SFrhRzJwlW57jQANMMoxOERS8IPI1o6_KoZ8F1mGpRYCwYTSNAD3OOANWPjrWIsj5PDSQcBxq_3_R07ygOeL8UgyloLDz-YinxgQb_jsJS4P9togZWm54_4RPvwweQ")',
                  }}
                ></div>
                <div className="flex flex-col overflow-hidden">
                  <h1 className="text-slate-900 dark:text-white text-sm font-semibold leading-normal truncate">
                    Dr. A. Smith
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal truncate">
                    Gastroenterology
                  </p>
                </div>
              </div>
              <nav className="flex flex-col gap-2 mt-2">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors group"
                >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">
                    dashboard
                  </span>
                  <p className="text-sm font-medium leading-normal">
                    Dashboard
                  </p>
                </Link>
                <Link
                  to="/new-patient"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:text-primary"
                >
                  <span className="material-symbols-outlined text-primary fill-1">
                    upload_file
                  </span>
                  <p className="text-sm font-medium leading-normal">
                    New Analysis
                  </p>
                </Link>
                <Link
                  to="/live-analysis"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors group"
                >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">
                    group
                  </span>
                  <p className="text-sm font-medium leading-normal">
                    Patient Records
                  </p>
                </Link>
                <Link
                  to="/report"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors group"
                >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">
                    description
                  </span>
                  <p className="text-sm font-medium leading-normal">Reports</p>
                </Link>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors group"
                >
                  <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">
                    settings
                  </span>
                  <p className="text-sm font-medium leading-normal">Settings</p>
                </Link>
              </nav>
            </div>
            <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg h-10 px-4 bg-slate-100 dark:bg-surface-dark text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-sm font-bold leading-normal">
              <span className="material-symbols-outlined text-[20px]">
                logout
              </span>
              <span className="truncate">Log Out</span>
            </button>
          </div>
        </aside>

        <main className="flex flex-1 flex-col h-full overflow-hidden relative">
          <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-background-dark px-6 py-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 text-primary">
                <div className="size-8 text-primary">
                  <svg
                    fill="currentColor"
                    viewBox="0 0 256 256"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM96,136a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm40,0a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm40,0a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Z"
                      opacity="0.2"
                    ></path>
                    <path d="M208,24H48A24,24,0,0,0,24,48V208a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V48A24,24,0,0,0,208,24Zm8,184a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8ZM136,112v24a16,16,0,0,1-32,0V112a16,16,0,0,1,32,0Zm40,0v24a16,16,0,0,1-32,0V112a16,16,0,0,1,32,0Zm-80,0v24a16,16,0,0,1-32,0V112a16,16,0,0,1,32,0Z"></path>
                  </svg>
                </div>
                <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">
                  POLYPEYE
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <SearchBar placeholder="Search patients..." />
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-primary/10 rounded-full transition-colors">
                  <span className="material-symbols-outlined text-[24px]">
                    notifications
                  </span>
                  <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-surface-light dark:border-background-dark"></span>
                </button>
                <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-primary/10 rounded-full transition-colors">
                  <span className="material-symbols-outlined text-[24px]">
                    help
                  </span>
                </button>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
            <div className="mx-auto max-w-6xl flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    New Patient Analysis
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
                    Upload colonoscopy footage and enter patient details to
                    begin AI screening.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-surface-dark px-3 py-1.5 rounded-full">
                  <span className="material-symbols-outlined text-[18px]">
                    verified_user
                  </span>
                  <span>HIPAA Compliant Environment</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
                  <div className="bg-surface-light dark:bg-surface-dark rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-colors group relative flex flex-col items-center justify-center py-20 px-8 text-center h-[400px]">
                    <input
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      type="file"
                    />
                    <div className="bg-primary/10 group-hover:bg-primary/20 rounded-full p-6 mb-6 transition-colors">
                      <span className="material-symbols-outlined text-primary text-[48px]">
                        cloud_upload
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                      Upload Colonoscopy Video
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
                      Drag and drop MP4 or MOV files here, or click to browse
                      files.
                      <br />
                      <span className="text-xs opacity-70">
                        Max file size 2GB. Supported formats: .mp4, .mov, .avi
                      </span>
                    </p>
                    <button className="bg-slate-900 dark:bg-primary text-white hover:bg-slate-800 dark:hover:bg-primary/90 px-6 py-2.5 rounded-lg font-medium transition-colors shadow-sm">
                      Select Video File
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-primary font-medium">
                        <span className="material-symbols-outlined text-[20px]">
                          hd
                        </span>
                        <span>Resolution</span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Minimum 1080p required for optimal polyp detection.
                      </p>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-primary font-medium">
                        <span className="material-symbols-outlined text-[20px]">
                          speed
                        </span>
                        <span>Frame Rate</span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        30fps or 60fps recommended for smooth analysis.
                      </p>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-primary font-medium">
                        <span className="material-symbols-outlined text-[20px]">
                          encrypted
                        </span>
                        <span>Security</span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        End-to-end encryption for all patient data uploads.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 xl:col-span-4 flex flex-col">
                  <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm sticky top-6">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">
                        person_add
                      </span>
                      Patient Information
                    </h2>
                    <form className="flex flex-col gap-5">
                      <div className="space-y-1.5">
                        <label
                          className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                          htmlFor="patient-id"
                        >
                          Patient ID
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">
                            badge
                          </span>
                          <input
                            className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            id="patient-id"
                            placeholder="Enter MRN or ID"
                            type="text"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label
                          className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                          htmlFor="patient-name"
                        >
                          Full Name
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">
                            person
                          </span>
                          <input
                            className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            id="patient-name"
                            placeholder="First and Last Name"
                            type="text"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                            htmlFor="patient-age"
                          >
                            Age
                          </label>
                          <input
                            className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            id="patient-age"
                            placeholder="Ex: 45"
                            type="number"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label
                            className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                            htmlFor="patient-gender"
                          >
                            Gender
                          </label>
                          <div className="relative">
                            <select
                              className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none"
                              id="patient-gender"
                              defaultValue=""
                            >
                              <option disabled value="">
                                Select
                              </option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </select>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none material-symbols-outlined text-[20px]">
                              expand_more
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label
                          className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                          htmlFor="notes"
                        >
                          Clinical Notes (Optional)
                        </label>
                        <textarea
                          className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                          id="notes"
                          placeholder="Previous history of polyps..."
                          rows={3}
                        ></textarea>
                      </div>
                      <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-700">
                        <Link
                          to="/live-analysis"
                          className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-lg shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                          <span className="material-symbols-outlined">
                            smart_toy
                          </span>
                          Start AI Analysis
                        </Link>
                        <p className="text-center text-xs text-slate-400 mt-3">
                          By starting analysis, you agree to the{" "}
                          <a className="text-primary hover:underline" href="#">
                            Terms of Service
                          </a>
                          .
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
