/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Cpu,
  Network,
  Database,
  Search,
  Share2,
  Wrench,
  Layers,
  ArrowRight,
  UserCheck,
  Zap,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChapterVisProps {
  chapterId: number;
}

export default function ChapterVis({ chapterId }: ChapterVisProps) {
  // Milestone state
  const getMilestoneIndex = (id: number) => {
    if (id <= 3) return 0; // Novice: C1-C3
    if (id <= 7) return 1; // Builder: C4-C7
    if (id <= 11) return 2; // Architect: C8-C11
    return 3; // Enterprise Pioneer: C12-C15
  };

  const milestones = [
    { title: "Foundations", range: "C1-C3", desc: "Core 4 Pillars & ReAct loops", icon: Sparkles, color: "text-blue-400" },
    { title: "Developer Tooling", range: "C4-C7", desc: "RAG data databases, scripts & simple files", icon: Wrench, color: "text-cyan-400" },
    { title: "Advanced Architectures", range: "C8-C11", desc: "Multi-Agent loops & vector searches", icon: Network, color: "text-indigo-400" },
    { title: "Enterprise Scaling", range: "C12-C15", desc: "Monetization models, safety & deployment", icon: Zap, color: "text-amber-400" }
  ];

  const currentMilestoneIdx = getMilestoneIndex(chapterId);

  // Pillar explorer states (For Chapter 2)
  const [selectedPillar, setSelectedPillar] = useState<'brain' | 'memory' | 'tools' | 'planning'>('brain');

  // Vector DB simulator states (For Chapter 5 & Chapter 8)
  const [ragQuery, setRagQuery] = useState('agent monetization market trends');
  const [ragRetrieving, setRagRetrieving] = useState(false);
  const [ragStep, setRagStep] = useState<0 | 1 | 2 | 3>(0);
  const [nearestNeighbors, setNearestNeighbors] = useState<{ id: string; doc: string; sim: number }[]>([]);

  // Multi agent collaboration states (For Chapter 3 & Chapter 10)
  const [activeAgentNode, setActiveAgentNode] = useState<'manager' | 'researcher' | 'writer' | 'reviewer' | null>(null);
  const [collaborationLogs, setCollaborationLogs] = useState<string[]>([]);
  const [collabRunning, setCollabRunning] = useState(false);

  // Trigger Vector search simulation logic
  const handleSimulateRag = () => {
    if (ragRetrieving) return;
    setRagRetrieving(true);
    setRagStep(1);
    setNearestNeighbors([]);

    // Step 1: Vectorize Query
    setTimeout(() => {
      setRagStep(2);
      
      // Step 2: Extract Nearest Neighbor vectors
      setTimeout(() => {
        setRagStep(3);
        setNearestNeighbors([
          { id: "#vec-8812", doc: "Autonomous system pricing scales on average at $0.05 per action", sim: 0.89 },
          { id: "#vec-1022", doc: "Agent startups utilizing tiered subscription loops boost margins by 40%", sim: 0.82 },
          { id: "#vec-4790", doc: "Deploying Python worker teams directly onto secure sandboxed API gateways", sim: 0.54 }
        ]);
        setRagRetrieving(false);
      }, 1000);
    }, 800);
  };

  // Trigger Multi-Agent Collaboration loop animation
  const startCollaborationLoop = () => {
    if (collabRunning) return;
    setCollabRunning(true);
    setCollaborationLogs([]);
    
    const steps = [
      { node: 'manager' as const, log: "👑 Manager Agent: Receives prompt. Developing optimal newsletter drafting script." },
      { node: 'researcher' as const, log: "🔍 Researcher Agent: Searching arXiv academic logs for multi-agent safety theories..." },
      { node: 'manager' as const, log: "👑 Manager Agent: Passes raw data from Researcher to copywriter." },
      { node: 'writer' as const, log: "✍ Writer Agent: Synthesizes facts to generate a 3-paragraph executive newsletter draft." },
      { node: 'reviewer' as const, log: "⚖ Reviewer Agent: Audits generated draft, testing code boundaries and removing hallucinations." },
      { node: 'manager' as const, log: "👑 Manager Agent: Output validated cleanly. Dispatched safely to user." }
    ];

    let cursor = 0;
    const intervalIdx = setInterval(() => {
      if (cursor >= steps.length) {
        clearInterval(intervalIdx);
        setCollabRunning(false);
        setActiveAgentNode(null);
        return;
      }
      
      setActiveAgentNode(steps[cursor].node);
      setCollaborationLogs(prev => [...prev, steps[cursor].log]);
      cursor++;
    }, 1400);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. MILESTONE AND ROADMAP TIMELINE (Always shown on Chapters to gamify learning progress) */}
      <div className="bg-[#0b101d] rounded-2xl border border-blue-950/40 p-4 md:p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              My Learning Milestone: Tier {currentMilestoneIdx + 1} ({milestones[currentMilestoneIdx].title})
            </h4>
          </div>
          <span className="text-[10px] font-mono text-slate-500 font-bold bg-[#070b13] px-2.5 py-0.5 rounded border border-blue-950/20">
            Chapter {chapterId} of 15 Full Curriculum
          </span>
        </div>

        {/* Timeline track */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
          {milestones.map((m, idx) => {
            const isActive = idx === currentMilestoneIdx;
            const isCompleted = idx < currentMilestoneIdx;
            const Icon = m.icon;

            return (
              <div
                key={idx}
                className={`p-3 rounded-xl border transition-all flex flex-col justify-between h-[100px] ${
                  isActive
                    ? 'bg-blue-950/20 border-blue-500/80 shadow-lg shadow-blue-500/5'
                    : isCompleted
                    ? 'bg-[#060a12]/50 border-emerald-950/20 text-slate-400'
                    : 'bg-[#060a12]/30 border-blue-950/10 text-slate-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider block opacity-70">
                      {m.range}
                    </span>
                    <span className={`text-[11px] font-display font-bold mt-0.5 block ${
                      isActive ? 'text-white' : isCompleted ? 'text-slate-300' : 'text-slate-500'
                    }`}>
                      {m.title}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-blue-500/10 ' + m.color : isCompleted ? 'bg-emerald-950/25 text-emerald-400' : 'bg-slate-950 text-slate-600'}`}>
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                </div>

                <p className="text-[10px] text-slate-500 leading-snug font-sans mt-2">
                  {m.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. CUSTOM INTERACTIVE VISUALIZER BASD ON LESSON CHAPTER */}
      
      {/* Chapter 2: The Core 4 Pillars Explorer */}
      {chapterId === 2 && (
        <div className="bg-[#0a0f1d] border border-blue-950/40 rounded-2xl p-5 md:p-6 space-y-5">
          <div className="flex items-center space-x-2 border-b border-blue-950/30 pb-3">
            <Cpu className="w-5 h-5 text-blue-500" />
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
              Pillar Interface Inspector: Interactive Workspace
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Left column menu - Col 4 */}
            <div className="md:col-span-4 flex flex-col space-y-2">
              {[
                { id: 'brain' as const, label: "Pillar 1: The Brain (LLM)", desc: "Cognitive reasoning logic engine", icon: Cpu },
                { id: 'memory' as const, label: "Pillar 2: Memory Storage", desc: "Short/long-term context vectors", icon: Database },
                { id: 'tools' as const, label: "Pillar 3: Active Tools (APIs)", desc: "Interact with external platforms", icon: Wrench },
                { id: 'planning' as const, label: "Pillar 4: ReAct Loops", desc: "Sequential workflow orchestrations", icon: Layers }
              ].map((pil) => (
                <button
                  key={pil.id}
                  onClick={() => setSelectedPillar(pil.id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center space-x-3 transition-all ${
                    selectedPillar === pil.id
                      ? 'bg-blue-950/30 border-blue-500 text-white'
                      : 'bg-[#070b13] border-blue-950/20 text-slate-400 hover:bg-slate-900/40'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${selectedPillar === pil.id ? 'bg-blue-600/20 text-blue-400' : 'bg-slate-950 text-slate-500'}`}>
                    <pil.icon className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-semibold">{pil.label}</p>
                    <p className="text-[9px] text-slate-500 truncate mt-0.5">{pil.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right column: active display pane - Col 8 */}
            <div className="md:col-span-8 bg-[#070b13] border border-blue-950/30 rounded-xl p-5 relative min-h-[220px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPillar}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest block">
                    ACTIVE INSPECTION REGISTRY: Pillar ID - {selectedPillar.toUpperCase()}
                  </span>

                  {selectedPillar === 'brain' && (
                    <div className="space-y-2 leading-relaxed text-xs">
                      <p className="text-slate-200 font-semibold text-sm">Large Language Models (LLM)</p>
                      <p className="text-slate-400">
                        The brain makes raw predictions. It acts as the routing calculator. It evaluates human prompts and matches target functions with relevant JSON outputs.
                      </p>
                      <div className="border border-blue-950/40 bg-[#0c1223]/50 p-2.5 rounded-lg text-[10px] font-mono space-y-1">
                        <p className="text-slate-500">// Simulated Prompt parsing</p>
                        <p className="text-slate-300">"Check Google Calendar for slots" ➔ <span className="text-blue-400">google_calendar_api()</span></p>
                      </div>
                    </div>
                  )}

                  {selectedPillar === 'memory' && (
                    <div className="space-y-2 leading-relaxed text-xs">
                      <p className="text-slate-200 font-semibold text-sm">Short-term & Long-term Buffer</p>
                      <p className="text-slate-400">
                        Keeps agent conversations stateful. Directs vector searches against personal document files to prevent LLM memory overflows.
                      </p>
                      <div className="border border-blue-950/40 bg-[#0c1223]/50 p-2.5 rounded-lg text-[10px] font-mono space-y-1">
                        <p className="text-indigo-400">RAM Context Array: [ user_name: "AI Pioneer", active_credits: 50.00 ]</p>
                      </div>
                    </div>
                  )}

                  {selectedPillar === 'tools' && (
                    <div className="space-y-2 leading-relaxed text-xs">
                      <p className="text-slate-200 font-semibold text-sm">Digital Action APIs & Utilities</p>
                      <p className="text-slate-400">
                        Extends code capabilities. Let's an LLM perform mathematical equations, browse internet logs, edit customer tickets, or write new files.
                      </p>
                      <div className="border border-blue-950/40 bg-[#0c1223]/50 p-2.5 rounded-lg text-[10px] font-mono flex flex-wrap gap-2 text-slate-300">
                        <span className="bg-[#10192a] px-2 py-1 rounded">✓ serp_google_search</span>
                        <span className="bg-[#10192a] px-2 py-1 rounded">✓ local_repl_terminal</span>
                        <span className="bg-[#10192a] px-2 py-1 rounded">✓ nodemailer_sender</span>
                      </div>
                    </div>
                  )}

                  {selectedPillar === 'planning' && (
                    <div className="space-y-2 leading-relaxed text-xs">
                      <p className="text-slate-200 font-semibold text-sm">Reasoning & Acting Workflows</p>
                      <p className="text-slate-400">
                        The planning loop drives execution. If an agent hits a dead end, self-reflection prompts trigger correction cycles and retry processes.
                      </p>
                      <div className="border border-blue-950/40 bg-[#0c1223]/50 p-2.5 rounded-lg text-[10px] font-mono text-emerald-400">
                        Thought ➔ Tool Call ➔ Read Observation ➔ Self-Correct loop
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="text-[9px] text-slate-500 font-mono border-t border-blue-950/20 pt-2 mt-4 flex justify-between">
                <span>Pillar State variables verified OK</span>
                <span>SYSTEM VERSION 2.1</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chapter 5, 8 & 11: Real-time Vector DB & RAG Query Simulator */}
      {(chapterId === 5 || chapterId === 8 || chapterId === 11) && (
        <div className="bg-[#0a0f1d] border border-blue-950/40 rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-blue-950/30 pb-3">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
                Retrieval-Augmented Generation (RAG) Embeddings Simulator
              </h4>
            </div>
            <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/20 border border-indigo-900/30 px-2 py-0.5 rounded uppercase">
              CHAPTER {chapterId} LABS
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            See how query strings are mapped to 1536-dimensional vector space, searching semantic chunks to output a rich LLM context prompt:
          </p>

          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={ragQuery}
                onChange={(e) => setRagQuery(e.target.value)}
                placeholder="Enter semantic query words..."
                className="flex-1 bg-[#060a12] text-xs px-3.5 py-2.5 rounded-xl border border-blue-950/40 focus:outline-none focus:border-indigo-500 text-slate-150"
              />
              <button
                onClick={handleSimulateRag}
                disabled={ragRetrieving}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-xs font-semibold px-4 rounded-xl text-white transition-colors"
              >
                {ragRetrieving ? 'Searching Vector Space...' : 'Query Vector DB'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Dynamic steps visualization */}
              <div className={`p-3 rounded-xl border transition-all text-xs flex flex-col justify-between ${
                ragStep >= 1 ? 'border-blue-500 text-white bg-blue-950/10' : 'border-blue-950/20 text-slate-500'
              }`}>
                <div>
                  <div className="flex items-center space-x-1 mb-1 font-bold">
                    <span className="w-4 h-4 rounded-full bg-blue-900 text-blue-400 text-[10px] flex items-center justify-center font-mono">1</span>
                    <span className="font-display">Text Embedding</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Query token string is converted to mathematical floating point arrays.
                  </p>
                </div>
                {ragStep >= 1 && (
                  <p className="text-[9px] font-mono text-blue-400 truncate mt-3">[ 0.1147, -0.9231, 0.4077, ... ]</p>
                )}
              </div>

              <div className={`p-3 rounded-xl border transition-all text-xs flex flex-col justify-between ${
                ragStep >= 2 ? 'border-purple-500 text-white bg-purple-950/10' : 'border-blue-950/20 text-slate-500'
              }`}>
                <div>
                  <div className="flex items-center space-x-1 mb-1 font-bold">
                    <span className="w-4 h-4 rounded-full bg-purple-900 text-purple-400 text-[10px] flex items-center justify-center font-mono">2</span>
                    <span className="font-display">Cosine Distance Match</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Calculates distance matching score database records instantly.
                  </p>
                </div>
                {ragStep >= 2 && (
                  <p className="text-[9px] font-mono text-purple-400 mt-3 flex items-center justify-between">
                    <span>Searching Pinecone/Chroma</span>
                    <span className="animate-pulse font-bold text-emerald-400">Match active</span>
                  </p>
                )}
              </div>

              <div className={`p-3 rounded-xl border transition-all text-xs flex flex-col justify-between ${
                ragStep >= 3 ? 'border-indigo-500 text-white bg-indigo-950/10' : 'border-blue-950/20 text-slate-500'
              }`}>
                <div>
                  <div className="flex items-center space-x-1 mb-1 font-bold">
                    <span className="w-4 h-4 rounded-full bg-indigo-900 text-indigo-400 text-[10px] flex items-center justify-center font-mono">3</span>
                    <span className="font-display">Form LLM Prompt</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Injects retrieved facts as system instructions inside context window.
                  </p>
                </div>
                {ragStep >= 3 && (
                  <p className="text-[9px] font-mono text-indigo-400 mt-3 text-right">Prompt: Compiled ok</p>
                )}
              </div>
            </div>

            {/* Results displaying */}
            {nearestNeighbors.length > 0 && (
              <div className="bg-[#060a12] border border-blue-950/30 p-4 rounded-xl space-y-2 font-sans">
                <p className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest block">
                  📂 TOP SEMANTIC NESTED MATCHED DOCUMENTS RETRIEVED:
                </p>
                <div className="space-y-2">
                  {nearestNeighbors.map((n, i) => (
                    <div key={i} className="bg-[#0b1222] border border-slate-900 p-2.5 rounded text-xs flex items-center justify-between">
                      <div className="space-y-0.5 max-w-[80%]">
                        <span className="text-[8px] font-mono text-indigo-400 uppercase bg-indigo-950/30 px-1.5 py-0.5 rounded">{n.id}</span>
                        <p className="text-slate-300 font-sans leading-relaxed mt-0.5">{n.doc}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 font-mono">Similarity</span>
                        <p className="text-emerald-400 font-bold font-mono text-xs mt-0.5">{(n.sim * 100).toFixed(1)}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chapter 3 & Chapter 10: Multi-Agent Collaboration Network */}
      {(chapterId === 3 || chapterId === 10) && (
        <div className="bg-[#0a0f1d] border border-blue-950/40 rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-blue-950/30 pb-3">
            <div className="flex items-center space-x-2">
              <Network className="w-5 h-5 text-blue-500" />
              <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
                Multi-Agent Sequential Message workflow
              </h4>
            </div>
            <button
              onClick={startCollaborationLoop}
              disabled={collabRunning}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-[11px] font-semibold rounded-lg text-white font-sans transition-colors"
            >
              {collabRunning ? 'Processing Mesh...' : 'Animate Message Flows'}
            </button>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Role-playing loops reduce token fatigue by delegating duties. Watch message passing states bounce across specialized workers below:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 py-4 relative">
            
            {/* Manager Node */}
            <div className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center transition-all min-h-[110px] ${
              activeAgentNode === 'manager' 
                ? 'border-blue-500 text-white bg-blue-950/20 scale-102 blue-glow' 
                : 'border-blue-950/20 text-slate-400 bg-[#070b13]'
            }`}>
              <Cpu className="w-5 h-5 text-blue-500 mb-2" />
              <p className="text-xs font-bold leading-none">C-Suite Manager</p>
              <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono tracking-wider">Coordinated Routing</span>
            </div>

            {/* Researcher Node */}
            <div className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center transition-all min-h-[110px] ${
              activeAgentNode === 'researcher' 
                ? 'border-cyan-500 text-white bg-cyan-950/20 scale-102 blue-glow' 
                : 'border-blue-950/20 text-slate-400 bg-[#070b13]'
            }`}>
              <Search className="w-5 h-5 text-cyan-400 mb-2" />
              <p className="text-xs font-bold leading-none">Researcher API Specialist</p>
              <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono tracking-wider">ArXiv Searches</span>
            </div>

            {/* Writer Node */}
            <div className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center transition-all min-h-[110px] ${
              activeAgentNode === 'writer' 
                ? 'border-indigo-500 text-white bg-indigo-950/20 scale-102 blue-glow' 
                : 'border-blue-950/20 text-slate-400 bg-[#070b13]'
            }`}>
              <Wrench className="w-5 h-5 text-indigo-400 mb-2" />
              <p className="text-xs font-bold leading-none">Markdown Writer</p>
              <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono tracking-wider">Synthesized Copies</span>
            </div>

            {/* Reviewer Node */}
            <div className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center transition-all min-h-[110px] ${
              activeAgentNode === 'reviewer' 
                ? 'border-purple-500 text-white bg-purple-950/20 scale-102 blue-glow' 
                : 'border-blue-950/20 text-slate-400 bg-[#070b13]'
            }`}>
              <UserCheck className="w-5 h-5 text-purple-400 mb-2" />
              <p className="text-xs font-bold leading-none">Validation Reviewer</p>
              <span className="text-[9px] text-slate-500 mt-1 uppercase font-mono tracking-wider">Hallucination Audits</span>
            </div>

          </div>

          {/* Logs scroll console */}
          <div className="bg-[#05080d] border border-blue-950/30 p-3.5 rounded-xl font-mono text-[11px] min-h-[100px] max-h-[180px] overflow-y-auto space-y-1.5 scrollbar-thin">
            {collaborationLogs.length === 0 ? (
              <span className="text-slate-600 italic block mt-3 text-center">Click "Animate Message Flows" to launch task relays...</span>
            ) : (
              collaborationLogs.map((log, lidx) => (
                <div key={lidx} className="border-b border-blue-950/10 pb-1 text-slate-350 leading-relaxed font-mono">
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Chapter 12-14: Monetization Models Calculator */}
      {chapterId >= 12 && chapterId <= 14 && (
        <div className="bg-[#0a0f1d] border border-blue-950/40 rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-blue-950/30 pb-3">
            <Database className="w-5 h-5 text-amber-500" />
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
              Agent Startup monetization ROI Estimator
            </h4>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Enterprise scaling relies on granular unit economics. Toggle mock API traffic sizes below to instantly grade potential margins:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#070b13] p-4 rounded-xl border border-blue-950/30 space-y-3">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest block">Start-up Metrics:</span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Average price billed (Seat/Mo):</span>
                  <span className="text-slate-200 font-bold">$29.00 / user</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total concurrent active enterprise users:</span>
                  <span className="text-slate-200 font-bold">150 Seats</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Average token model cost per run:</span>
                  <span className="text-slate-200 font-bold">$0.024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Billed monthly gross revenue flow:</span>
                  <span className="text-emerald-400 font-bold">$4,350.00 / Mo</span>
                </div>
              </div>
            </div>

            <div className="bg-[#070b13] p-4 rounded-xl border border-blue-950/30 space-y-2 relative overflow-hidden">
              <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest block">Unit margins grade:</span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Calculated margin yield:</span>
                  <span className="text-emerald-400 font-bold">89.4% (Massive Margin)</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal font-sans">
                  By routing standard tasks through lightweight models like Gemini 1.5 Flash instead of fully detailed reasoning models, systems preserve token space and secure robust yields.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
