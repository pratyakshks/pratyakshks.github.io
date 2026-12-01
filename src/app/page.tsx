"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InteractiveWorkShowcase from "@/components/InteractiveWorkShowcase";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import { portfolioData } from "@/data/portfolioData";

export default function Home() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const { personal } = portfolioData;

  // Global Cmd+K / Ctrl+K keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-cyan-500 selection:text-black">
      <Navbar onOpenCmd={() => setCmdOpen(true)} />
      <main>
        <Hero />
        <InteractiveWorkShowcase />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onCopyEmail={copyEmail}
      />
    </div>
  );
}
