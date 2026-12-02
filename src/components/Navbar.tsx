"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, FileText, Mail, Check, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import ThemeToggle from "@/components/ThemeToggle";

interface NavbarProps {
  onOpenCmd: () => void;
}

export default function Navbar({ onOpenCmd }: NavbarProps) {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090b]/80 backdrop-blur-md border-b border-zinc-800/80 px-4 sm:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700/80 flex items-center justify-center font-mono font-bold text-xs text-cyan-400 group-hover:border-cyan-500/50 transition-colors">
            PS
          </div>
          <div className="hidden sm:block">
            <span className="font-semibold text-sm tracking-tight text-zinc-200 group-hover:text-white transition-colors">
              {personal.name}
            </span>
            <span className="text-[11px] font-mono text-zinc-500 ml-2">
              Software Engineer &bull; Nagarro
            </span>
          </div>
        </a>
      </div>

      {/* Command Palette Trigger */}
      <button
        onClick={onOpenCmd}
        className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs hover:border-zinc-700 hover:text-zinc-200 transition-colors shrink-0"
      >
        <Search className="w-3.5 h-3.5 text-zinc-400" />
        <span className="hidden md:inline">Search commands, projects, docs...</span>
        <span className="md:hidden">Search</span>
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-[10px] font-mono text-zinc-400">
          ⌘K
        </kbd>
      </button>

      {/* Header Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
          title="GitHub Profile (@pratyakshks)"
        >
          <Github className="w-4 h-4" />
        </a>
        <Link
          href="/resume/"
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-mono transition-colors whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Resume</span>
        </Link>
        <button
          onClick={copyEmail}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors whitespace-nowrap"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Mail className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy Email"}</span>
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
