"use client";

import { useState } from "react";
import { Github, Info, X } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolioData";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="max-w-5xl mx-auto px-4 sm:px-8 mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-bold text-xl text-white">Selected Engineering Projects</h2>
        <span className="font-mono text-xs text-zinc-500">Source &amp; System Specs</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-400">{proj.subtitle}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <h3 className="font-semibold text-lg text-white mb-2">{proj.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">{proj.description}</p>
            </div>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {proj.tech.slice(0, 4).map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800/80 text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
                <a
                  href={proj.githubUrl || "https://github.com/pratyakshks"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Repository &rarr;</span>
                </a>
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-zinc-900 border border-zinc-700/80 rounded-xl max-w-xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-mono text-xs text-cyan-400 mb-1">{selectedProject.subtitle}</div>
              <h3 className="font-heading font-bold text-2xl text-white mb-4">{selectedProject.title}</h3>

              <p className="text-sm text-zinc-300 leading-relaxed mb-6">{selectedProject.description}</p>

              <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 mb-6 space-y-2">
                <div className="text-xs font-mono text-zinc-400 uppercase font-semibold">Key Highlights:</div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400">&bull;</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-800 text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <a
                  href={selectedProject.githubUrl || portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 text-xs font-mono transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View Repository &rarr;</span>
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
