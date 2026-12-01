"use client";

import { useState } from "react";
import { Mail, Copy, Check, Linkedin, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Contact() {
  const { personal } = portfolioData;
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const copy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 sm:px-8 mb-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-bold text-xl text-white">Direct Contact</h2>
        <span className="font-mono text-xs text-zinc-500">Fast Turnaround</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>Email</span>
            </span>
            <button
              type="button"
              onClick={() => copy(personal.email, "email")}
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              {copiedType === "email" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedType === "email" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <a href={`mailto:${personal.email}`} className="font-mono text-sm text-zinc-200 hover:text-white break-all">
            {personal.email}
          </a>
        </div>

        {/* Connect Online */}
        <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-zinc-500 block">Connect Online</span>
            <span className="text-sm text-zinc-200 font-medium mt-1 block">LinkedIn &amp; GitHub</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
