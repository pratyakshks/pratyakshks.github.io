"use client";

import { useState } from "react";
import { portfolioData, SkillCategory } from "@/data/portfolioData";

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Skills" },
    { id: "ai", label: "AI / GenAI & ML" },
    { id: "data-cloud", label: "Cloud & Big Data" },
    { id: "languages", label: "Languages" },
    { id: "web", label: "Backend & Web" },
  ];

  const filtered =
    activeCategory === "all"
      ? skills
      : skills.filter((s: SkillCategory) => s.category === activeCategory);

  return (
    <section id="skills" className="max-w-5xl mx-auto px-4 sm:px-8 mb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="font-heading font-bold text-xl text-white">Technical Arsenal</h2>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3 py-1 text-xs font-mono rounded-lg transition-colors ${
                activeCategory === c.id
                  ? "bg-zinc-800 text-cyan-300 font-semibold border border-zinc-700"
                  : "bg-zinc-900/60 text-zinc-400 hover:text-white border border-zinc-800/80"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
        {filtered.map((s) => (
          <div
            key={s.name}
            className="p-3 rounded-lg bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
          >
            <div className="text-sm font-medium text-zinc-200">{s.name}</div>
            <div className="text-[10px] font-mono text-zinc-500 mt-0.5 truncate">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
