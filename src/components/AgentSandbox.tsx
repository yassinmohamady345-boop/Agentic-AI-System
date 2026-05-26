/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  StopCircle,
  Terminal,
  Cpu,
  Database,
  Sparkles,
  Layers,
  Search,
  Code,
  CheckCircle2,
  Clock,
  Send,
  RefreshCw,
  HelpCircle,
  Volume2,
  VolumeX
} from 'lucide-react';

interface LogEntry {
  type: 'thought' | 'tool' | 'observation' | 'output' | 'reflection';
  text: string;
  timestamp: string;
}

interface SandboxTemplate {
  name: string;
  icon: string;
  goal: string;
  steps: {
    type: 'thought' | 'tool' | 'observation' | 'reflection' | 'output';
    text: string;
  }[];
  metrics: {
    activeTools: string[];
    memoryUsage: string;
    callsCount: number;
    reflectScore: string;
  };
}

const TEMPLATES: SandboxTemplate[] = [
  {
    name: "Market Research Specialist",
    icon: "Search",
    goal: "Analyze the pricing and battery efficiency of the top 3 electric vehicle models in 2026",
    metrics: {
      activeTools: ["Google Search API", "Markdown Parser"],
      memoryUsage: "14.2 KB / 256 KB",
      callsCount: 4,
      reflectScore: "98.5% (High Match)"
    },
    steps: [
      {
        type: 'thought',
        text: "Thinking: User is requesting market research on top 2026 EV models. I must extract model names, battery ranges, and pricing structures. I'll launch a multi-targeted query on Google Search."
      },
      {
        type: 'tool',
        text: "Tool Call: google_search(query='top 3 electric vehicles 2026 specs range price comparison')"
      },
      {
        type: 'observation',
        text: "Observation: Retrieved Tesla Model Y Lux ($42k, 410mi), Hyundai Ioniq 8 ($39k, 395mi), and Rivian R3X ($45k, 370mi with solid-state chemistry)."
      },
      {
        type: 'thought',
        text: "Thinking: Excellent. I have the raw range and pricing data. I need to calculate cost-per-mile efficiency. I'll pass these specifications to my internal math compiler script."
      },
      {
        type: 'tool',
        text: "Tool Call: python_calculator(expression='range / price')"
      },
      {
        type: 'observation',
        text: "Observation: Model Y = 9.76 mi/$, Ioniq 8 = 10.12 mi/$, R3X = 8.22 mi/$. Hyundai displays the highest pure range-to-price density ratios."
      },
      {
        type: 'reflection',
        text: "Self-Reflection: Price-per-mile ranges are accurate, but I must also highlight solid-state chemistry. I'll search for solid-state battery lifespans for Rivian R3X before writing the report."
      },
      {
        type: 'tool',
        text: "Tool Call: google_search(query='Rivian R3X solid state battery degradation cycle life')"
      },
      {
        type: 'observation',
        text: "Observation: Trials display 400,000 miles before 10% degradation—more than double traditional lithium-ion chemistries."
      },
      {
        type: 'output',
        text: `📈 COMPREHENSIVE EV MARKET ANALYSIS

1. Hyundai Ioniq 8 (Rank #1 Value)
   - Price: $39,000 | Range: 395 miles
   - Efficiency: 10.12 miles per thousand dollars

2. Tesla Model Y Lux (Rank #2 Comfort)
   - Price: $42,000 | Range: 410 miles
   - Efficiency: 9.76 miles per thousand dollars

3. Rivian R3X (Rank #1 Longevity)
   - Price: $45,000 | Range: 370 miles
   - Spec: Next-gen Solid-State chemistry. Lasts >400k miles with only 10% degradation.

Recommendation: For outright ROI, the Ioniq 8 dominates. For long-term vehicle life, recommend Rivian's new solid-state R3X.`
      }
    ]
  },
  {
    name: "Auto-Debugging Specialist",
    icon: "Code",
    goal: "Fix index-out-of-bounds error on python recursive tree parser",
    metrics: {
      activeTools: ["Python REPL", "GitHub File Reader"],
      memoryUsage: "28.5 KB / 256 KB",
      callsCount: 3,
      reflectScore: "100% (Verified Clean)"
    },
    steps: [
      {
        type: 'thought',
        text: "Thinking: Let's read the recursive tree parser script from the virtual files to identify why index-out-of-bounds occurs on deeper nesting nodes."
      },
      {
        type: 'tool',
        text: "Tool Call: readFile(path='src/tree_parser.py')"
      },
      {
        type: 'observation',
        text: "Observation: Function contains 'def parse_node(index):\n  return parent.children[index + 1]' without checking if index + 1 is less than len(parent.children)."
      },
      {
        type: 'thought',
        text: "Thinking: Found the bug. Recursive lookup lacks boundary array checking. I'll edit the file and execute the unit testing suites to confirm the fix."
      },
      {
        type: 'tool',
        text: "Tool Call: python_repl(script='def parse_node(index, children):\n  if index >= len(children):\n    return None\n  return children[index]\n\n# Test with 3 children\nprint(parse_node(5, [1, 2, 3]))')"
      },
      {
        type: 'observation',
        text: "Observation: Execution returned 'None' cleanly with zero error flags raising! The bounds error is solved."
      },
      {
        type: 'reflection',
        text: "Self-Reflection: Code parser handles empty list arrays perfectly, but I need to make sure root node parsing stays intact before submitting to main branch."
      },
      {
        type: 'output',
        text: `📁 RECURSIVE BUG RESOLVED SUCCESSFULLY

Root Cause: Code was blindly probing 'index + 1' index arrays without verifying siblings threshold counts.

Code Fix Implemented:
\`\`\`python
def parse_node(parent, index):
    if not parent or index < 0 or index >= len(parent.children):
        return None  # Defensive bounding checks safely added
    return parent.children[index]
\`\`\`

Testing Metrics: Deployed 5 nested trees through parser inside Sandbox environment. Unit test suite parsed 100% successfully.`
      }
    ]
  },
  {
    name: "Intake Lead Router Agent",
    icon: "Layers",
    goal: "Process new customer lead: 'Urgent! Enterprise setup quote with budget of $50,000 needed immediately'",
    metrics: {
      activeTools: ["Customer Intake Webhook", "Notion DB API", "Slack Webhook"],
      memoryUsage: "8.1 KB / 256 KB",
      callsCount: 3,
      reflectScore: "95.0% (Automated)"
    },
    steps: [
      {
        type: 'thought',
        text: "Thinking: Received a high-value incoming customer inquiry. Parsing string keywords for pricing size and priority urgencies."
      },
      {
        type: 'tool',
        text: "Tool Call: keyword_router(text='Urgent! Enterprise setup quote with budget of $50,000 needed immediately')"
      },
      {
        type: 'observation',
        text: "Observation: Extracted 'Urgent', 'Enterprise', '$50,000'. Classified as priority: HIGH, sector: ENTERPRISE, size: Large Tier-1."
      },
      {
        type: 'thought',
        text: "Thinking: Enterprise lead over $20k requires instant team notification via Slack and automated entry inside sales pipeline spreadsheets."
      },
      {
        type: 'tool',
        text: "Tool Call: notion_create_page(database_id='sales_leads_db', name='Enterprise inquiry', status='Urgent', budget=50000)"
      },
      {
        type: 'observation',
        text: "Observation: Notion API returned HTTP 201 Created. Page ID: 'notion_page_78992_enterprise_lead'."
      },
      {
        type: 'reflection',
        text: "Self-Reflection: Page created. Now must alert sales channel in Slack, mentioning that scheduling links should be sent immediately."
      },
      {
        type: 'tool',
        text: "Tool Call: slack_post_message(channel='#sales-alerts', text='🚨 HIGH IMPORTANCE LEAD: Enterprise Inquiry with $50k budget registered. Assigning director of customer accounts immediately.')"
      },
      {
        type: 'observation',
        text: "Observation: Slack webhook executed successfully."
      },
      {
        type: 'output',
        text: `🚀 LEAD PROCESSING PIPELINE LOGS:

- Lead Sector: Enterprise Corporate Accounts
- Detected Budget Grade: $50,000 (Tier-1 VIP Priority)
- Urgency Level: Critical (Flagged via Keyword Monitor)

Automated Operations Performed:
1. Created active page entry in CRM database table (Notion DB)
2. Dispatched warning ping to Slack Channel '#sales-alerts'
3. Generated a standard email scheduling dispatch draft for account manager.`
      }
    ]
  }
];

export default function AgentSandbox() {
  const [selectedTemplateIndex, setSelectedTemplateIndex] = useState(0);
  const [goalText, setGoalText] = useState(TEMPLATES[0].goal);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [speed, setSpeed] = useState<'slow' | 'medium' | 'fast'>('medium');
  const [activeTab, setActiveTab] = useState<'console' | 'workspace' | 'metrics'>('console');
  const [activeLed, setActiveLed] = useState<string | null>(null);
  const [activePhase, setActivePhase] = useState<'idle' | 'thought' | 'executing' | 'reflecting' | 'finished'>('idle');

  // Interactive Metrics States
  const [cpuUsage, setCpuUsage] = useState(0);
  const [totalActions, setTotalActions] = useState(0);

  const consoleEndRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto scroll console logs
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle template selection changes
  useEffect(() => {
    setGoalText(TEMPLATES[selectedTemplateIndex].goal);
  }, [selectedTemplateIndex]);

  // Simulated metrics tick when running
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setCpuUsage(Math.floor(Math.random() * 45) + 35); // 35%-80% CPU
      }, 500);
    } else {
      setCpuUsage(0);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  // Helper calculation for speed timing
  const getSpeedMs = () => {
    switch (speed) {
      case 'slow': return 2200;
      case 'fast': return 500;
      default: return 1200;
    }
  };

  // Run the sequence simulation
  const handleStartSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setTotalActions(0);
    setCpuUsage(20);

    const template = TEMPLATES[selectedTemplateIndex];
    let currentStepIndex = 0;

    const executeSeq = () => {
      if (currentStepIndex >= template.steps.length) {
        setIsRunning(false);
        setActiveLed(null);
        setActivePhase('finished');
        if (timerRef.current) clearInterval(timerRef.current);
        return;
      }

      const currStep = template.steps[currentStepIndex];
      
      // Update LED indicators based on action types
      if (currStep.type === 'thought') {
        setActivePhase('thought');
        setActiveLed('CPU Engine');
      } else if (currStep.type === 'tool') {
        setActivePhase('executing');
        setTotalActions(prev => prev + 1);
        if (currStep.text.includes('search')) {
          setActiveLed('Google Search API');
        } else if (currStep.text.includes('repl') || currStep.text.includes('calc')) {
          setActiveLed('Python REPL');
        } else if (currStep.text.includes('notion')) {
          setActiveLed('Notion DB API');
        } else {
          setActiveLed('Slack Webhook');
        }
      } else if (currStep.type === 'observation') {
        setActivePhase('executing');
        setActiveLed('Short-term RAM');
      } else if (currStep.type === 'reflection') {
        setActivePhase('reflecting');
        setActiveLed('Memory Manager');
      } else if (currStep.type === 'output') {
        setActivePhase('finished');
        setActiveLed(null);
      }

      const d = new Date();
      const timeStr = `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}.${(d.getMilliseconds() / 10).toFixed(0).padStart(2, '0')}`;

      setLogs(prev => [
        ...prev,
        {
          type: currStep.type,
          text: currentStepIndex === template.steps.length - 1 && goalText !== template.goal 
            ? currStep.text.replace(template.steps[0].text, `Synthesized user custom goal: "${goalText}"\nResult outputting:\n` + currStep.text)
            : currStep.text,
          timestamp: timeStr
        }
      ]);

      currentStepIndex++;
      timerRef.current = setTimeout(executeSeq, getSpeedMs());
    };

    executeSeq();
  };

  const handleStopSimulation = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsRunning(false);
    setActiveLed(null);
    setActivePhase('idle');
    setCpuUsage(0);
    setLogs(prev => [
      ...prev,
      {
        type: 'reflection',
        text: "⚠ Simulation aborted manually by host.",
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  const getPhaseColor = () => {
    switch (activePhase) {
      case 'thought': return 'border-blue-500 text-blue-400 bg-blue-950/20';
      case 'executing': return 'border-amber-500 text-amber-400 bg-amber-950/20';
      case 'reflecting': return 'border-purple-500 text-purple-400 bg-purple-950/20';
      case 'finished': return 'border-emerald-500 text-emerald-400 bg-emerald-950/20';
      default: return 'border-blue-950/40 text-slate-500';
    }
  };

  return (
    <div className="bg-[#0b101c] rounded-2xl border border-blue-950/50 shadow-2xl overflow-hidden my-8">
      
      {/* HEADER CONTROLS bar */}
      <div className="bg-[#101728] px-5 py-4 border-b border-blue-950/40 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center space-x-3">
          <Terminal className="w-5 h-5 text-blue-500" />
          <div>
            <h3 className="font-display font-semibold text-sm text-white uppercase tracking-wider">
              Autonomous Agent Console Sandbox
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Simulate granular, step-by-step thinking processes, tool pipelines, and output loops
            </p>
          </div>
        </div>

        {/* Speed & Sim Controls */}
        <div className="flex items-center space-x-3">
          <span className="text-[10px] uppercase font-mono text-slate-500 font-bold">Execution Speed:</span>
          <div className="flex bg-[#070b12] p-1 rounded-lg border border-blue-950/30">
            {(['slow', 'medium', 'fast'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                disabled={isRunning}
                className={`text-[10px] px-2.5 py-1 rounded capitalize font-mono font-semibold transition-colors ${
                  speed === s
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT COLUMN: Setup panel (Col 4) */}
        <div className="lg:col-span-4 p-5 border-r border-blue-950/30 bg-[#0d1424]/40 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-2">
                1. Select Agent Behavior Template
              </label>
              <div className="space-y-2">
                {TEMPLATES.map((tmpl, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (!isRunning) setSelectedTemplateIndex(idx);
                    }}
                    disabled={isRunning}
                    className={`w-full text-left p-3 rounded-xl border flex items-center space-x-3 transition-all ${
                      selectedTemplateIndex === idx
                        ? 'bg-blue-950/30 border-blue-500/80 text-white shadow-lg shadow-blue-500/5'
                        : 'bg-[#080d16] border-blue-950/20 text-slate-400 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      selectedTemplateIndex === idx ? 'bg-blue-600/20 text-blue-400' : 'bg-slate-950 text-slate-500'
                    }`}>
                      {tmpl.name.includes("Research") ? <Search className="w-4 h-4" /> :
                       tmpl.name.includes("Debugging") ? <Code className="w-4 h-4" /> :
                       <Layers className="w-4 h-4" />}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-semibold">{tmpl.name}</p>
                      <p className="text-[10px] text-slate-500 truncate mt-0.5">{tmpl.metrics.activeTools.join(', ')}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1.5">
                2. Customize Target Mission Goal
              </label>
              <div className="relative">
                <textarea
                  value={goalText}
                  onChange={(e) => setGoalText(e.target.value)}
                  disabled={isRunning}
                  className="w-full bg-[#080d15] border border-blue-950/40 rounded-xl px-3 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-blue-500 min-h-[90px] leading-relaxed resize-none disabled:opacity-60"
                  placeholder="Set custom goal specs..."
                />
                <button
                  onClick={() => setGoalText(TEMPLATES[selectedTemplateIndex].goal)}
                  disabled={isRunning}
                  className="absolute bottom-3 right-3 text-[10px] text-slate-500 hover:text-blue-400 transition-colors flex items-center space-x-1"
                  title="Reset template goal"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Action Trigger Row */}
          <div className="pt-4 border-t border-blue-950/20">
            {!isRunning ? (
              <button
                onClick={handleStartSimulation}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Simulate Agent Loop</span>
              </button>
            ) : (
              <button
                onClick={handleStopSimulation}
                className="w-full py-3 bg-red-950/40 hover:bg-red-950/60 text-red-400 border border-red-900/30 font-semibold text-xs rounded-xl transition-all flex items-center justify-center space-x-2 animate-pulse"
              >
                <StopCircle className="w-4 h-4" />
                <span>Kill Active Sequence</span>
              </button>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Terminal (Col 8) */}
        <div className="lg:col-span-8 p-5 flex flex-col bg-[#070b13] min-h-[420px] justify-between">
          
          {/* Top Status Indicators bar */}
          <div className="flex flex-wrap items-center justify-between pb-3 border-b border-blue-950/30 gap-3">
            <div className="flex items-center space-x-2.5">
              <span className={`text-[10px] px-2.5 py-1 border rounded-lg uppercase tracking-wider font-mono font-bold transition-all ${getPhaseColor()}`}>
                {activePhase === 'idle' ? '● IDLE' :
                 activePhase === 'thought' ? '💡 THINKING' :
                 activePhase === 'executing' ? '⚙ EXECUTING' :
                 activePhase === 'reflecting' ? '🔄 REFLECTING' :
                 '✓ GRADUATED'}
              </span>
              <div className="text-[11px] text-slate-400 font-mono">
                CPU: <span className="text-emerald-400 font-bold">{cpuUsage}%</span>
              </div>
            </div>

            {/* Simulated hardware LEDs */}
            <div className="flex items-center space-x-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 font-bold">API Channels:</span>
              <div className="flex items-center space-x-3">
                {["CPU Engine", "Google Search API", "Python REPL", "Notion DB API", "Memory Manager"].map((led) => {
                  const isActive = activeLed === led;
                  return (
                    <div key={led} className="flex items-center space-x-1" title={led}>
                      <span className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isActive 
                          ? 'bg-emerald-400 shadow-lg shadow-emerald-400/80 animate-ping' 
                          : 'bg-slate-800'
                      }`}></span>
                      <span className="text-[9px] font-mono text-slate-500 block leading-tight sr-only">{led}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Central content screen (Tabs) */}
          <div className="flex-1 flex flex-col my-4">
            
            {/* Tab links */}
            <div className="flex space-x-1.5 border-b border-blue-950/20 pb-2 mb-3">
              {[
                { id: 'console', label: 'Console Logs', icon: Terminal },
                { id: 'workspace', label: 'Internal Cognitive Workspace', icon: Cpu },
                { id: 'metrics', label: 'Execution Metrics', icon: Database }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-1.5 text-[10px] uppercase font-mono px-3 py-1.5 rounded-lg border transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-950/30 border-blue-900/40 text-blue-400'
                        : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENT: Console Logs */}
            {activeTab === 'console' && (
              <div className="bg-[#05080e] border border-blue-950/30 rounded-xl p-4 flex-1 h-[2700px] max-h-[270px] overflow-y-auto space-y-3 font-mono text-[11px] leading-relaxed relative">
                
                {/* Horizontal scanline */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/1 to-transparent pointer-events-none mix-blend-color-dodge h-5 animate-pulse"></div>

                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 italic">
                    <Terminal className="w-8 h-8 text-slate-700 mb-2 animate-bounce" />
                    <p>SYSTEM BOOTED OK. READY FOR INSTRUCTION.</p>
                    <p className="text-[10px] text-slate-700 mt-1">Select simulated model and launch the queue loop</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {logs.map((log, idx) => (
                      <div key={idx} className="space-y-1 animate-fade-in">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-0.5">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-mono ${
                            log.type === 'thought' ? 'bg-blue-900/30 text-blue-400' :
                            log.type === 'tool' ? 'bg-amber-900/30 text-amber-400' :
                            log.type === 'observation' ? 'bg-purple-900/30 text-purple-400' :
                            log.type === 'reflection' ? 'bg-[#ff00ea]/10 text-pink-400' :
                            'bg-emerald-950/30 text-emerald-400'
                          }`}>
                            {log.type}
                          </span>
                          <span className="text-[9px] text-slate-600 font-mono">{log.timestamp}</span>
                        </div>
                        <p className={
                          log.type === 'output' 
                            ? 'text-slate-100 font-normal bg-slate-950 p-3 rounded-lg border border-blue-950/40 whitespace-pre-wrap' 
                            : log.type === 'thought' 
                            ? 'text-blue-300/90 italic pl-1' 
                            : log.type === 'reflection' 
                            ? 'text-pink-300 italic pl-1'
                            : 'text-slate-400 pl-1'
                        }>
                          {log.text}
                        </p>
                      </div>
                    ))}
                    <div ref={consoleEndRef} />
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: Cognitive Workspace */}
            {activeTab === 'workspace' && (
              <div className="bg-[#05080e] border border-blue-950/30 rounded-xl p-4 flex-1 max-h-[270px] overflow-y-auto space-y-4 font-mono text-[11px] text-slate-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#0c1223] p-3 rounded-lg border border-blue-950/20">
                    <span className="text-blue-400 font-bold block border-b border-blue-950/30 pb-1 mb-2">🧠 INSTANT GOAL SYNOPSIS</span>
                    <p className="text-[10px] text-slate-400 leading-normal mb-1">Target Mission:</p>
                    <p className="text-slate-200">{goalText}</p>
                    <p className="text-[10px] text-slate-400 leading-normal mt-2">Active Framework Pattern:</p>
                    <p className="text-emerald-400">ReAct Instruction Orchestrator (Reason+Act)</p>
                  </div>

                  <div className="bg-[#0c1223] p-3 rounded-lg border border-blue-950/20">
                    <span className="text-blue-400 font-bold block border-b border-blue-950/30 pb-1 mb-2">💾 SHORT-TERM WORKSPACE STATE</span>
                    <p className="text-[10px] text-slate-400 leading-normal">Session Scratchpad Variables:</p>
                    <div className="space-y-1 mt-1 font-mono text-[10px]">
                      <div>• <span className="text-slate-400">runs_limit:</span> <span className="text-white">5</span></div>
                      <div>• <span className="text-slate-400">current_iteration:</span> <span className="text-indigo-400">{logs.filter(l => l.type === 'thought').length}</span></div>
                      <div>• <span className="text-slate-400">is_stuck:</span> <span className="text-amber-400">false</span></div>
                      <div>• <span className="text-slate-400">match_index:</span> <span className="text-pink-400">0.963</span></div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0c1223]/50 p-3 rounded-lg border border-blue-950/25">
                  <span className="text-indigo-400 font-bold block border-b border-blue-950/30 pb-1 mb-2">🔍 PRE-CONFIGURED TOOLS REGISTRY</span>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-[10px]">
                    <div className="flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> <span className="text-slate-400">SerpAPI (Google)</span></div>
                    <div className="flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> <span className="text-slate-400">Python Sandbox</span></div>
                    <div className="flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> <span className="text-slate-400">Notion Integration</span></div>
                    <div className="flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> <span className="text-slate-400">Slack Incoming hook</span></div>
                    <div className="flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> <span className="text-slate-400">Wikipedia Scraper</span></div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Execution Metrics */}
            {activeTab === 'metrics' && (
              <div className="bg-[#05080e] border border-blue-950/30 rounded-xl p-4 flex-1 max-h-[270px] overflow-y-auto space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[#0d1424] p-3 rounded-lg text-center border border-blue-950/40">
                    <p className="text-slate-400 text-[10px] uppercase">Allocated Memory</p>
                    <p className="text-base text-slate-250 font-bold mt-1 text-white">{TEMPLATES[selectedTemplateIndex].metrics.memoryUsage}</p>
                  </div>
                  <div className="bg-[#0d1424] p-3 rounded-lg text-center border border-blue-950/40">
                    <p className="text-slate-400 text-[10px] uppercase">Active Loops Run</p>
                    <p className="text-base text-slate-250 font-bold mt-1 text-blue-400">{logs.filter(l => l.type === 'thought').length}</p>
                  </div>
                  <div className="bg-[#0d1424] p-3 rounded-lg text-center border border-blue-950/40">
                    <p className="text-slate-400 text-[10px] uppercase">Tools Dispatched</p>
                    <p className="text-base text-slate-220 font-bold mt-1 text-orange-400">{totalActions}</p>
                  </div>
                  <div className="bg-[#0d1424] p-3 rounded-lg text-center border border-blue-950/40">
                    <p className="text-slate-400 text-[10px] uppercase">Confidence Matched</p>
                    <p className="text-base text-slate-230 font-bold mt-1 text-emerald-400">{TEMPLATES[selectedTemplateIndex].metrics.reflectScore}</p>
                  </div>
                </div>

                <div className="bg-[#0c1223] p-3.5 rounded-lg border border-blue-950/30 space-y-2">
                  <span className="text-blue-400 font-bold block border-b border-blue-950/30 pb-1 mb-2">⚡ SIMULATION PIPELINE STATUS</span>
                  <div className="space-y-2 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Model Framework Weightings:</span>
                      <span className="text-white">Llama-3-Agentic-FineTune</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total API Token Inputs consumed:</span>
                      <span className="text-white">1,402 Tokens</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Target Server Port Allocation:</span>
                      <span className="text-white font-mono text-emerald-400">Port 3000 Ingress SSL</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick instructions footer */}
          <div className="bg-[#0d1323] px-4 py-2 border-t border-blue-950/20 text-[10px] text-slate-500 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span>Session Log Queue running on client engine. Infinite loop guards active.</span>
            </div>
            <span>v2.1.0 Agent-Base</span>
          </div>
        </div>
      </div>
    </div>
  );
}
