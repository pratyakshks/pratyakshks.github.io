"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Mail,
  FileDown,
  Github,
  ExternalLink,
  ArrowRight,
  Code2,
  Award,
  Terminal,
  Cpu,
  Layers,
  Send,
  Linkedin
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

export default function CommandPalette({ open, onClose, onCopyEmail }: CommandPaletteProps) {
  const { personal, projects } = portfolioData;
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Reset query on open
  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const navigationItems = [
    { label: "Shipped Systems (Interactive Sandbox)", href: "#work-showcase", icon: Cpu },
    { label: "Engineering Projects", href: "#projects", icon: Code2 },
    { label: "Work History & Experience", href: "#experience", icon: Layers },
    { label: "Technical Skills Matrix", href: "#skills", icon: Terminal },
    { label: "Certifications & Honors", href: "#certifications", icon: Award },
    { label: "Direct Contact Form", href: "#contact", icon: Send },
  ];

  const projectItems = useMemo(
    () =>
      projects.map((p) => ({
        label: `${p.title} (${p.subtitle})`,
        href: "#projects",
        badge: p.badge
      })),
    [projects]
  );

  const filteredNav = useMemo(() => {
    if (!query.trim()) return navigationItems;
    const q = query.toLowerCase();
    return navigationItems.filter((item) => item.label.toLowerCase().includes(q));
  }, [query]);

  const filteredProjects = useMemo(() => {
    if (!query.trim()) return projectItems;
    const q = query.toLowerCase();
    return projectItems.filter(
      (item) => item.label.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q)
    );
  }, [query, projectItems]);

  const showActions = useMemo(() => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      "copy contact email".includes(q) ||
      "preview resume".includes(q) ||
      "download resume".includes(q) ||
      "github".includes(q) ||
      "linkedin".includes(q) ||
      personal.email.toLowerCase().includes(q)
    );
  }, [query, personal.email]);

  const hasResults = filteredNav.length > 0 || filteredProjects.length > 0 || showActions;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-900 border border-zinc-700/80 rounded-xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[80vh]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3 border-b border-zinc-800 gap-2 shrink-0">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                id="command-search"
                name="command-search"
                aria-label="Search commands or jump to section"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                autoFocus
                className="w-full bg-transparent text-sm text-white focus:outline-none placeholder:text-zinc-500 font-mono"
              />
              <button
                onClick={onClose}
                className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            {/* Scrollable Results */}
            <div className="p-2 overflow-y-auto text-xs font-mono space-y-4">
              {/* Quick Actions */}
              {showActions && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] uppercase text-zinc-500 font-semibold tracking-wider">
                    Quick Actions
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() => {
                        onCopyEmail();
                        onClose();
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 flex items-center justify-between group transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Copy Contact Email</span>
                      </span>
                      <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400">{personal.email}</span>
                    </button>

                    <Link
                      href="/resume/"
                      onClick={onClose}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 flex items-center justify-between group transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <FileDown className="w-3.5 h-3.5 text-indigo-400" />
                        <span>View &amp; Download Résumé</span>
                      </span>
                      <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400">/resume</span>
                    </Link>

                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 flex items-center justify-between group transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Github className="w-3.5 h-3.5 text-white" />
                        <span>Open GitHub Profile</span>
                      </span>
                      <ExternalLink className="w-3 h-3 text-zinc-500" />
                    </a>

                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 flex items-center justify-between group transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                        <span>Open LinkedIn Profile</span>
                      </span>
                      <ExternalLink className="w-3 h-3 text-zinc-500" />
                    </a>
                  </div>
                </div>
              )}

              {/* Navigation Jump Targets */}
              {filteredNav.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] uppercase text-zinc-500 font-semibold tracking-wider">
                    Jump to Section
                  </div>
                  <div className="space-y-1">
                    {filteredNav.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={onClose}
                          className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 flex items-center justify-between group transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                            <span>{item.label}</span>
                          </span>
                          <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-zinc-300 transition-colors" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Projects */}
              {filteredProjects.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-[10px] uppercase text-zinc-500 font-semibold tracking-wider">
                    Projects
                  </div>
                  <div className="space-y-1">
                    {filteredProjects.map((proj) => (
                      <a
                        key={proj.label}
                        href={proj.href}
                        onClick={onClose}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300 flex items-center justify-between group transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Code2 className="w-3.5 h-3.5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
                          <span>{proj.label}</span>
                        </span>
                        <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-zinc-300 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {!hasResults && (
                <div className="py-8 text-center text-zinc-500 text-xs">
                  No commands or sections matching &quot;{query}&quot;
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
