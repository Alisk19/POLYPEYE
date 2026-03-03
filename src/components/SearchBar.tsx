import React from "react";

interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = "Search..." }: SearchBarProps) {
  return (
    <div className="hidden md:flex items-center bg-slate-100 dark:bg-surface-dark rounded-lg px-3 py-2 w-64 border border-transparent focus-within:border-primary/50 transition-colors">
      <span className="material-symbols-outlined text-slate-400 text-[20px]">
        search
      </span>
      <input
        className="bg-transparent border-none text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-0 w-full ml-2 p-0 h-auto outline-none"
        placeholder={placeholder}
        type="text"
      />
    </div>
  );
}
