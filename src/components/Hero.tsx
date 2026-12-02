"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const { personal, metrics } = portfolioData;

  return (
    <section id="hero" className="max-w-5xl mx-auto px-4 sm:px-8 pt-16 pb-12">
      {/* Live Availability Status */}
      <div className="flex items-start sm:items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0 mt-1 sm:mt-0" />
        <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider">
          Software Engineer &bull; Nagarro &bull; Available for AI &amp; Software Engineer Roles
        </span>
      </div>

      {/* Main Name Headline */}
      <h1 className="font-heading font-bold text-5xl sm:text-7xl text-cyan-400 tracking-tight leading-[1.05] mb-4">
        {personal.name}
      </h1>

      {/* Engineering Tagline */}
      <p className="font-heading font-medium text-xl sm:text-2xl text-zinc-200 tracking-tight leading-snug mb-5 max-w-3xl">
        Applied AI, LLM systems in production, and scalable data engineering.
      </p>

      {/* Direct, Grounded Bio */}
      <p className="text-zinc-400 text-lg sm:text-xl max-w-4xl leading-relaxed mb-6">
        I&apos;m Pratyaksh, a software engineer at <span className="text-zinc-200 font-medium">Nagarro</span> building <span className="text-cyan-400 font-medium">Applied AI</span> and backend systems in production. I design autonomous AI agents, custom <span className="text-cyan-400 font-medium sm:whitespace-nowrap">Model Context Protocol (MCP)</span> servers with <span className="text-zinc-200 font-medium">FastAPI</span> microservices, and <span className="text-zinc-200 font-medium">RAG</span> / fine-tuned LLM pipelines backed by <span className="text-zinc-200 font-medium">evals &amp; guardrails</span>, alongside high-throughput <span className="text-zinc-200 font-medium">Azure Databricks</span> ETL pipelines (50+ GB/day). Research and ML background from <span className="text-zinc-200 font-medium">IIT Kharagpur</span> and <span className="text-zinc-200 font-medium">IBM</span>.
      </p>

      {/* Action Links */}
      <div className="flex flex-wrap items-center gap-3 mb-10">
        <a
          href="#work-showcase"
          className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors flex items-center gap-1.5"
        >
          <span>Explore Shipped Systems</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-colors flex items-center gap-1.5"
        >
          <Github className="w-3.5 h-3.5 text-zinc-400" />
          <span>github.com/pratyakshks</span>
        </a>
      </div>

      {/* Linear-Style Precision Metric Strips */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-4 border-y border-zinc-800/80 mb-12">
        {metrics.map((m) => (
          <div key={m.label} className="p-3">
            <div className="font-mono font-bold text-2xl text-white tracking-tight">{m.metric}</div>
            <div className="text-xs text-zinc-300 font-medium mt-0.5">{m.label}</div>
            <div className="text-[11px] font-mono text-zinc-400 mt-1 truncate">{m.badge}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
