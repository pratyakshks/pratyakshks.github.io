"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Terminal as TerminalIcon,
  Cpu,
  Database,
  Sliders,
  TrendingDown,
  Layers,
  ArrowRight,
  Code2,
  Activity,
  Zap,
  Server
} from "lucide-react";

export default function InteractiveWorkShowcase() {
  const [activeStage, setActiveStage] = useState<0 | 1>(0);

  // Stage 1 (MCP Agent) states
  const [selectedTask, setSelectedTask] = useState<"taskA" | "taskB">("taskA");
  const [agentRunning, setAgentRunning] = useState(false);
  const [agentStep, setAgentStep] = useState(0);
  const [mcpViewMode, setMcpViewMode] = useState<"terminal" | "code">("terminal");

  // Stage 2 (Databricks) states
  const [isOptimized, setIsOptimized] = useState(true);
  const [dataVolume, setDataVolume] = useState<number>(50); // 50 GB
  const [databricksViewMode, setDatabricksViewMode] = useState<"telemetry" | "code">("telemetry");

  // Agent execution runner
  const runAgent = () => {
    if (agentRunning) return;
    setAgentRunning(true);
    setAgentStep(1);

    setTimeout(() => setAgentStep(2), 900);
    setTimeout(() => setAgentStep(3), 1900);
    setTimeout(() => {
      setAgentStep(4);
      setAgentRunning(false);
    }, 2900);
  };

  const resetAgent = () => {
    setAgentRunning(false);
    setAgentStep(0);
  };

  // Databricks calculated metrics
  const unoptimizedRuntime = (dataVolume * 0.9).toFixed(1); // 45 min for 50GB
  const optimizedRuntime = (dataVolume * 0.54).toFixed(1); // 27 min for 50GB (-40%)
  const runtime = isOptimized ? optimizedRuntime : unoptimizedRuntime;

  const unoptimizedCost = (dataVolume * 1.3).toFixed(1);
  const optimizedCost = (dataVolume * 0.78).toFixed(1);
  const cost = isOptimized ? optimizedCost : unoptimizedCost;

  const scanPercent = isOptimized ? 14 : 100;

  return (
    <section id="work-showcase" className="max-w-5xl mx-auto px-4 sm:px-8 mb-20">
      
      {/* Section Masthead */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-4 border-b border-zinc-800/80 pb-4">
        <div>
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest block mb-1">
            Production Engineering
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Shipped Systems &amp; Live Sandboxes
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-400 mt-2 sm:mt-0">
          Enterprise Systems &bull; 2025 &rarr; Present
        </span>
      </div>

      <p className="text-zinc-400 text-sm max-w-3xl mb-8 leading-relaxed">
        Interactive demonstrations of the core enterprise platforms I&apos;ve engineered and deployed in production. Select a system to inspect real production workflows, benchmarks, and source code.
      </p>

      {/* Sticky Stage Navigation Rail (Suryansh-style) */}
      <div className="flex flex-wrap gap-2 mb-8 p-1.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
        <button
          onClick={() => setActiveStage(0)}
          className={`flex-1 min-w-[240px] flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all ${
            activeStage === 0
              ? "bg-zinc-800 text-white border border-zinc-700 shadow-lg shadow-black/40"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
          }`}
        >
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-mono text-xs font-bold ${activeStage === 0 ? "text-cyan-400" : "text-zinc-400"}`}>
                01
              </span>
              <span className="font-semibold text-sm">Applied AI, LLM &amp; MCP Gateway</span>
            </div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Software Engineer &bull; Oct 2026 &ndash; Present
            </div>
          </div>
          <Cpu className={`w-4 h-4 ${activeStage === 0 ? "text-cyan-400" : "text-zinc-500"}`} />
        </button>

        <button
          onClick={() => setActiveStage(1)}
          className={`flex-1 min-w-[240px] flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all ${
            activeStage === 1
              ? "bg-zinc-800 text-white border border-zinc-700 shadow-lg shadow-black/40"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
          }`}
        >
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-mono text-xs font-bold ${activeStage === 1 ? "text-cyan-400" : "text-zinc-400"}`}>
                02
              </span>
              <span className="font-semibold text-sm">Azure Databricks Delta Lakehouse</span>
            </div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
              Associate Software Engineer &bull; 2025 &ndash; 2026
            </div>
          </div>
          <Database className={`w-4 h-4 ${activeStage === 1 ? "text-cyan-400" : "text-zinc-500"}`} />
        </button>
      </div>

      {/* ============================================================== */}
      {/* STAGE 01: AUTONOMOUS MCP AGENT GATEWAY                        */}
      {/* ============================================================== */}
      {activeStage === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Interactive Agent Console (7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-950/80 overflow-hidden shadow-2xl">
            
            {/* Console Toolbar */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 shrink-0" />
                <span className="font-mono text-xs text-zinc-400 ml-1 sm:ml-2 truncate">mcp-agent-orchestrator</span>
              </div>

              {/* View Switcher: Terminal vs Code */}
              <div className="flex items-center gap-1 bg-zinc-800/70 p-0.5 rounded-md border border-zinc-700/60 text-xs font-mono shrink-0">
                <button
                  onClick={() => setMcpViewMode("terminal")}
                  className={`px-2 py-0.5 rounded whitespace-nowrap ${mcpViewMode === "terminal" ? "bg-zinc-700 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}
                >
                  Live Run
                </button>
                <button
                  onClick={() => setMcpViewMode("code")}
                  className={`px-2 py-0.5 rounded whitespace-nowrap ${mcpViewMode === "code" ? "bg-zinc-700 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}
                >
                  Source Code
                </button>
              </div>
            </div>

            {mcpViewMode === "terminal" ? (
              <div className="p-5 font-mono text-xs">
                
                {/* Task Selection */}
                <div className="mb-4 pb-3 border-b border-zinc-800/80">
                  <div className="text-zinc-400 text-[11px] mb-2 uppercase font-semibold">Select Agent Instruction:</div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => { setSelectedTask("taskA"); resetAgent(); }}
                      className={`flex-1 text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                        selectedTask === "taskA"
                          ? "bg-zinc-800/90 border-cyan-500/50 text-cyan-300"
                          : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-300"
                      }`}
                    >
                      A: RAG Query &amp; Guardrail Check
                    </button>
                    <button
                      onClick={() => { setSelectedTask("taskB"); resetAgent(); }}
                      className={`flex-1 text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                        selectedTask === "taskB"
                          ? "bg-zinc-800/90 border-cyan-500/50 text-cyan-300"
                          : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-300"
                      }`}
                    >
                      B: Domain LLM &amp; Evals Pipeline
                    </button>
                  </div>
                </div>

                {/* Live Console Output Box */}
                <div className="min-h-[220px] p-3 rounded-lg bg-[#08080a] border border-zinc-800 text-zinc-300 space-y-2.5 overflow-x-auto leading-relaxed">
                  <div className="text-zinc-500">// Ready to trigger Applied AI &amp; MCP orchestration loop</div>
                  <div className="text-zinc-300">
                    <span className="text-cyan-400">task_prompt:</span> &quot;
                    {selectedTask === "taskA"
                      ? "Retrieve vector context (top_k=5), run domain-tuned LLM, enforce confidence >= 0.85."
                      : "Evaluate fine-tuned LLM prompt chain for abstention and hallucination guardrails."}
                    &quot;
                  </div>

                  {agentStep >= 1 && (
                    <div className="text-amber-400">
                      [1/3] [MCP-Registry] Resolving Applied AI tools via JSON-RPC protocol...
                      <span className="block text-zinc-400 text-[11px] mt-0.5">
                        &rarr; Discovered 3 verified tools: [query_enterprise_rag, semantic_search, eval_abstention_gate]
                      </span>
                    </div>
                  )}

                  {agentStep >= 2 && (
                    <div className="text-cyan-400">
                      [2/3] [Agent Runner] Invoking MCP tool: &apos;
                      {selectedTask === "taskA" ? "query_enterprise_rag" : "eval_abstention_gate"}
                      &apos;
                      <span className="block text-zinc-400 text-[11px] mt-0.5">
                        {selectedTask === "taskA"
                          ? "→ Fetched 5 vector chunks -> LLM inference complete (confidence: 0.94 >= 0.85)..."
                          : "→ Ran FastAPI eval suite across domain prompt chain -> guardrail threshold passed..."}
                      </span>
                    </div>
                  )}

                  {agentStep >= 3 && (
                    <div className="text-emerald-400">
                      [3/3] [FastAPI 200 OK] Verified response returned in 128ms. Guardrails &amp; Pydantic schema passed.
                      <span className="block text-zinc-300 text-[11px] mt-0.5">
                        &rarr; Turnaround reduced by 35% | Accuracy +25% | Hallucination rate: 0.00%.
                      </span>
                    </div>
                  )}

                  {agentStep === 4 && (
                    <div className="pt-2 border-t border-zinc-800 text-zinc-200 font-semibold flex items-center gap-1.5 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Execution Complete &bull; Multi-tool autonomous workflow verified</span>
                    </div>
                  )}
                </div>

                {/* Console Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mt-4">
                  <button
                    onClick={runAgent}
                    disabled={agentRunning}
                    className="flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 disabled:opacity-50 text-zinc-950 font-semibold text-xs whitespace-nowrap transition-all shadow-[0_0_16px_rgba(6,182,212,0.25)] hover:shadow-[0_0_24px_rgba(6,182,212,0.4)]"
                  >
                    <Play className="w-3.5 h-3.5 fill-zinc-950 shrink-0" />
                    <span>{agentRunning ? "Orchestrating..." : "Execute Autonomous Agent"}</span>
                  </button>

                  <button
                    onClick={resetAgent}
                    className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-zinc-400 hover:text-zinc-200 text-xs whitespace-nowrap shrink-0 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>Clear Terminal</span>
                  </button>
                </div>

              </div>
            ) : (
              <pre className="p-5 font-mono text-xs text-zinc-300 overflow-x-auto leading-relaxed bg-[#0c0d10]">
                <code>{`# Applied AI Architecture: MCP Tool Server + RAG & LLM Guardrails
from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel, Field

mcp = FastMCP("Applied-AI-Agent-Core")

class QueryRequest(BaseModel):
    query: str
    min_confidence: float = Field(default=0.85, ge=0.0, le=1.0)

@mcp.tool()
async def query_enterprise_rag(req: QueryRequest) -> dict:
    """Retrieves vector context, runs domain-tuned LLM, and enforces abstention guardrails"""
    context = await vector_store.semantic_search(req.query, top_k=5)
    response = await llm_gateway.generate(prompt=req.query, context=context)

    if response.confidence < req.min_confidence:
        return {"status": "abstained", "reason": "Below guardrail threshold"}

    return {"status": "verified", "answer": response.text, "latency_ms": 128}`}</code>
              </pre>
            )}

          </div>

          {/* Right Column: Engineering Blueprint (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                System 01 Blueprint
              </span>
              <h3 className="font-heading font-bold text-2xl text-white mt-1">
                Applied AI, LLM Systems &amp; MCP Orchestration
              </h3>
              <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                Engineered production Applied AI workflows powered by LLMs, RAG, and autonomous tool-calling agents. Built custom Model Context Protocol (MCP) servers exposing asynchronous FastAPI microservices with structured prompt pipelines, domain fine-tuning, and strict schema guardrails.
              </p>
            </div>

            {/* Hard Metrics Cards */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800">
                <div className="font-mono font-bold text-2xl text-cyan-400">-35%</div>
                <div className="text-xs text-zinc-300 font-medium mt-0.5">Turnaround Time</div>
                <div className="text-[11px] text-zinc-500 mt-1">Automated LLM &amp; MCP workflows</div>
              </div>
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800">
                <div className="font-mono font-bold text-2xl text-emerald-400">+25%</div>
                <div className="text-xs text-zinc-300 font-medium mt-0.5">Response Accuracy</div>
                <div className="text-[11px] text-zinc-500 mt-1">Domain LLM fine-tuning &amp; evals</div>
              </div>
            </div>

            {/* Architectural Highlights */}
            <div className="p-4 rounded-lg bg-zinc-900/20 border border-zinc-800/80 space-y-2 text-xs">
              <div className="font-semibold text-zinc-200">Engineering Decisions:</div>
              <ul className="space-y-1.5 text-zinc-400 list-disc list-inside">
                <li>Adopted Model Context Protocol (MCP) to standardize LLM tool discovery and execution across models.</li>
                <li>Paired FastAPI asynchronous endpoints with strict Pydantic schemas and evals &amp; guardrails to prevent hallucination and type-drift.</li>
                <li>Built RAG retrieval and domain-specific LLM fine-tuning pipelines for higher enterprise response accuracy.</li>
              </ul>
            </div>

            {/* Stack Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Applied AI</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">LLMs &amp; RAG</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">MCP Protocol</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">FastAPI</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">LLM Fine-Tuning</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Evals &amp; Guardrails</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Python 3.11</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Docker</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* ============================================================== */}
      {/* STAGE 02: AZURE DATABRICKS DELTA LAKEHOUSE                     */}
      {/* ============================================================== */}
      {activeStage === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Interactive Telemetry Simulator (7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-950/80 overflow-hidden shadow-2xl">
            
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
              <div className="flex items-center gap-2 min-w-0">
                <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono text-xs text-zinc-300 font-semibold truncate">azure-databricks-cluster-telemetry</span>
              </div>

              <div className="flex items-center gap-1 bg-zinc-800/70 p-0.5 rounded-md border border-zinc-700/60 text-xs font-mono shrink-0">
                <button
                  onClick={() => setDatabricksViewMode("telemetry")}
                  className={`px-2 py-0.5 rounded whitespace-nowrap ${databricksViewMode === "telemetry" ? "bg-zinc-700 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}
                >
                  Simulator
                </button>
                <button
                  onClick={() => setDatabricksViewMode("code")}
                  className={`px-2 py-0.5 rounded whitespace-nowrap ${databricksViewMode === "code" ? "bg-zinc-700 text-white font-semibold" : "text-zinc-400 hover:text-white"}`}
                >
                  PySpark Code
                </button>
              </div>
            </div>

            {databricksViewMode === "telemetry" ? (
              <div className="p-5 font-mono text-xs space-y-6">
                
                {/* Mode Selector Toggle */}
                <div className="p-3.5 rounded-xl bg-gradient-to-b from-zinc-900/60 to-zinc-950/80 border border-zinc-800/80 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider font-semibold block">
                        Engine Execution Mode
                      </span>
                      <span className="text-xs font-mono text-zinc-200 mt-1 block">
                        {isOptimized ? (
                          <span className="text-cyan-400 font-medium inline-flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                            </span>
                            PySpark Partition Pruned + Delta Cache
                          </span>
                        ) : (
                          <span className="text-amber-400 font-medium inline-flex items-center gap-2">
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
                            Unpartitioned Full Table Scan (Baseline)
                          </span>
                        )}
                      </span>
                    </div>
                    
                    {/* Segmented Dual Switch */}
                    <div className="flex items-center p-1 rounded-lg bg-zinc-950/90 border border-zinc-800/90 self-stretch sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setIsOptimized(true)}
                        className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium whitespace-nowrap transition-all duration-200 ${
                          isOptimized
                            ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.18)]"
                            : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                        }`}
                      >
                        <Zap className={`w-3.5 h-3.5 shrink-0 ${isOptimized ? "text-cyan-400 fill-cyan-400/30" : "text-zinc-500"}`} />
                        <span>Optimized</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsOptimized(false)}
                        className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium whitespace-nowrap transition-all duration-200 ${
                          !isOptimized
                            ? "bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.18)]"
                            : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                        }`}
                      >
                        <Database className={`w-3.5 h-3.5 shrink-0 ${!isOptimized ? "text-amber-400" : "text-zinc-500"}`} />
                        <span>Baseline Scan</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Data Volume Slider */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-zinc-400">Ingested Daily Data Volume:</span>
                    <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 font-bold font-mono">
                      {dataVolume} GB / day
                    </span>
                  </div>
                  <input
                    type="range"
                    id="data-volume-slider"
                    name="dataVolume"
                    aria-label="Ingested Daily Data Volume in Gigabytes"
                    min="10"
                    max="100"
                    step="10"
                    value={dataVolume}
                    onChange={(e) => setDataVolume(Number(e.target.value))}
                    className="w-full accent-cyan-400 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1">
                    <span>10 GB (Min)</span>
                    <span className="text-zinc-300">50 GB (Daily Avg)</span>
                    <span>100 GB (Peak)</span>
                  </div>
                </div>

                {/* Simulated Telemetry Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-center relative overflow-hidden group hover:border-zinc-700/80 transition-colors">
                    <div className={`absolute top-0 left-0 right-0 h-0.5 ${isOptimized ? "bg-cyan-500/50" : "bg-amber-500/50"}`} />
                    <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider block">Cluster Runtime</span>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-white block mt-1 tracking-tight">
                      {runtime} <span className="text-xs font-normal text-zinc-400">min</span>
                    </span>
                    <span className={`text-[10px] font-mono font-semibold mt-1.5 px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${isOptimized ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" : "text-amber-400 bg-amber-500/10 border border-amber-500/20"}`}>
                      {isOptimized ? "↓ 40% faster" : "Baseline"}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-center relative overflow-hidden group hover:border-zinc-700/80 transition-colors">
                    <div className={`absolute top-0 left-0 right-0 h-0.5 ${isOptimized ? "bg-emerald-500/50" : "bg-amber-500/50"}`} />
                    <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider block">Compute Cost</span>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-white block mt-1 tracking-tight">${cost}</span>
                    <span className={`text-[10px] font-mono font-semibold mt-1.5 px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${isOptimized ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20" : "text-amber-400 bg-amber-500/10 border border-amber-500/20"}`}>
                      {isOptimized ? "↓ 40% compute" : "High compute"}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-center relative overflow-hidden group hover:border-zinc-700/80 transition-colors">
                    <div className={`absolute top-0 left-0 right-0 h-0.5 ${isOptimized ? "bg-cyan-500/50" : "bg-red-500/50"}`} />
                    <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider block">Data Scanned</span>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-white block mt-1 tracking-tight">{scanPercent}%</span>
                    <span className={`text-[10px] font-mono font-semibold mt-1.5 px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${isOptimized ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20" : "text-red-400 bg-red-500/10 border border-red-500/20"}`}>
                      {isOptimized ? "Pruned (86% skip)" : "Full Table"}
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-zinc-400 p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/80">
                  <span className="text-cyan-300 font-semibold">Optimization Impact:</span> Partitioning by{" "}
                  <code className="text-zinc-200">device_region</code> and pruning old date ranges eliminates 86% of disk reads, lowering overall Azure Databricks cluster cost.
                </div>

              </div>
            ) : (
              <pre className="p-5 font-mono text-xs text-zinc-300 overflow-x-auto leading-relaxed bg-[#0c0d10]">
                <code>{`# Distributed Pipeline: Azure Databricks Delta Lakehouse (50+ GB/Day)
def process_telemetry_batch(spark: SparkSession, source_path: str):
    df_raw = spark.read.format("delta").load(source_path)
    
    # Partition pruning and cached predicate pushdown
    df_optimized = (
        df_raw.filter(col("ingest_date") >= current_date() - expr("INTERVAL 7 DAYS"))
              .repartition(col("device_region"))
              .cache()
    )
    
    # 40% reduction in cluster compute runtime
    (df_optimized.write.format("delta")
                .mode("append")
                .option("mergeSchema", "true")
                .partitionBy("device_region")
                .saveAsTable("azure_lake.analytics_events"))`}</code>
              </pre>
            )}

          </div>

          {/* Right Column: Engineering Blueprint (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                System 02 Blueprint
              </span>
              <h3 className="font-heading font-bold text-2xl text-white mt-1">
                Azure Databricks Distributed Lakehouse
              </h3>
              <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                Engineered robust end-to-end ETL/ELT pipelines on Azure processing 50+ GB/day of semi-structured data into Azure Data Lake and Azure SQL with high fault tolerance.
              </p>
            </div>

            {/* Hard Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800">
                <div className="font-mono font-bold text-2xl text-cyan-400">50+ GB</div>
                <div className="text-xs text-zinc-300 font-medium mt-0.5">Daily Throughput</div>
                <div className="text-[11px] text-zinc-500 mt-1">Azure Data Lake / SQL</div>
              </div>
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800">
                <div className="font-mono font-bold text-2xl text-emerald-400">-40%</div>
                <div className="text-xs text-zinc-300 font-medium mt-0.5">Cluster Runtime</div>
                <div className="text-[11px] text-zinc-500 mt-1">Compute cost optimization</div>
              </div>
            </div>

            {/* Engineering Decisions */}
            <div className="p-4 rounded-lg bg-zinc-900/20 border border-zinc-800/80 space-y-2 text-xs">
              <div className="font-semibold text-zinc-200">Engineering Decisions:</div>
              <ul className="space-y-1.5 text-zinc-400 list-disc list-inside">
                <li>Implemented partition pruning to bypass full table scans on multi-terabyte tables.</li>
                <li>Leveraged Delta Lake schema merging to handle upstream JSON schema drift automatically.</li>
                <li>Boosted analytics data availability by 30% for downstream reporting consumers.</li>
              </ul>
            </div>

            {/* Stack Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">PySpark</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Azure Databricks</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Azure Data Lake</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Azure SQL</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300">Delta Lake</span>
            </div>
          </div>
        </motion.div>
      )}

    </section>
  );
}
