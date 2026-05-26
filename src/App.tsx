/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Sparkles,
  Cpu,
  Network,
  Wrench,
  Database,
  Users,
  Terminal,
  Smile,
  FileText,
  Briefcase,
  CircleDollarSign,
  Award,
  ShieldAlert,
  Rocket,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  CheckCircle2,
  Bookmark,
  Search,
  Menu,
  X,
  Printer,
  Share2,
  ExternalLink,
  Eye,
  HelpCircle,
  RefreshCw,
  Sliders,
  Play,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { chaptersData, eBookImages, bonusSection, endingSection } from './data/chapters';
import { Chapter, CustomDiagram, ActionableStep } from './types';

// Modular Visual Components
import AgentSandbox from './components/AgentSandbox';
import ChapterVis from './components/ChapterVis';
import CertificateView from './components/CertificateView';

export default function App() {
  // Navigation states
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(0); // 0 = Cover, 1-15 = Chapters, 16 = Bonus, 17 = Graduation
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [compactMode, setCompactMode] = useState(false);

  // Copied code feedback states
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  // Checklist states (restored from localStorage)
  const [completedSteps, setCompletedSteps] = useState<{ [key: string]: boolean }>(() => {
    try {
      const saved = localStorage.getItem('agent_ebook_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<{ [key: number]: boolean }>({});

  // Certificate printing state
  const [recipientName, setRecipientName] = useState('AI Pioneer');

  // Preserve checklist state changes
  useEffect(() => {
    localStorage.setItem('agent_ebook_checklist', JSON.stringify(completedSteps));
  }, [completedSteps]);

  // Handle Copy Code
  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedStates((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedStates((prev) => ({ ...prev, [id]: false }));
    }, 2000);
  };

  // Toggle Bookmark
  const toggleBookmark = (idx: number) => {
    setBookmarks((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  // Toggle Step Completion
  const toggleStep = (chapterId: number, stepIndex: number) => {
    const key = `${chapterId}-${stepIndex}`;
    setCompletedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Handle Quiz Answer Selection
  const selectQuizOption = (chapterId: number, optionIndex: number) => {
    if (quizSubmitted[chapterId]) return;
    setQuizAnswers((prev) => ({ ...prev, [chapterId]: optionIndex }));
  };

  // Submit Quiz Action
  const submitQuiz = (chapterId: number) => {
    if (quizAnswers[chapterId] === undefined) return;
    setQuizSubmitted((prev) => ({ ...prev, [chapterId]: true }));
  };

  // Total checklist stats
  const totalStepsInBook = chaptersData.reduce((acc, chap) => acc + chap.actionableSteps.length, 0);
  const completedStepsCount = Object.values(completedSteps).filter(Boolean).length;
  const globalProgressPercent = totalStepsInBook > 0 ? Math.round((completedStepsCount / totalStepsInBook) * 100) : 0;

  // Chapter icon router helper
  const renderIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Network': return <Network className={className} />;
      case 'Wrench': return <Wrench className={className} />;
      case 'Database': return <Database className={className} />;
      case 'Users2': return <Users className={className} />;
      case 'Terminal': return <Terminal className={className} />;
      case 'Smile': return <Smile className={className} />;
      case 'ClipboardSignature': return <FileText className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'DollarSign': return <CircleDollarSign className={className} />;
      case 'Award': return <Award className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Rocket': return <Rocket className={className} />;
      default: return <BookOpen className={className} />;
    }
  };

  // Filtering chapters search function
  const filteredChapters = chaptersData.filter(chap =>
    chap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chap.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chap.sections.some(sec => sec.title.toLowerCase().includes(searchQuery.toLowerCase()) || sec.content.some(p => p.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 font-sans antialiased flex flex-col selection:bg-blue-600 selection:text-white">
      {/* GLOW DECORATIONS */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-950/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* HEADER BAR */}
      <header className="sticky top-0 z-30 bg-[#090e18]/90 backdrop-blur-md border-b border-blue-950/40 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-blue-950/40 rounded-lg text-slate-300 transition-colors"
            title="Toggle Sidebar"
          >
            {sidebarOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5 text-blue-400" />}
          </button>
          <div className="flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-blue-500 animate-pulse" />
            <span className="font-display font-medium text-lg tracking-tight bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              AI Academy Reader
            </span>
          </div>
        </div>

        {/* Global Progress Indicators */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <span>Book Mastery Checklist:</span>
            <div className="w-28 bg-[#152033] rounded-full h-2 overflow-hidden border border-blue-950/30">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${globalProgressPercent}%` }}
              ></div>
            </div>
            <span className="font-mono text-blue-400 font-bold">{globalProgressPercent}%</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCompactMode(!compactMode)}
              className={`p-1.5 rounded-md text-xs font-medium flex items-center space-x-1 border transition-all ${
                compactMode
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-blue-950/20 text-slate-400 border-blue-950/40 hover:bg-blue-950/50'
              }`}
              title="Toggle reading focus width"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{compactMode ? 'Focus On' : 'Default'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* SHELL WRAPPER */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* SIDEBAR */}
        <aside
          className={`transition-all duration-300 border-r border-blue-950/30 bg-[#080d15] flex flex-col shrink-0 ${
            sidebarOpen ? 'w-80' : 'w-0 pointer-events-none -translate-x-full absolute md:relative z-40 h-[calc(100vh-64px)]'
          }`}
        >
          {/* Search bar inside Sidebar */}
          <div className="p-4 border-b border-blue-950/30 flex flex-col space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search topics (e.g. CrewAI, RAG)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#10192a] border border-blue-950/40 rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:border-blue-500/60 font-sans text-slate-200"
              />
            </div>
          </div>

          {/* List of sections */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            <div className="px-3 py-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              eBook Cover & Intro
            </div>

            {/* Cover Menu Item */}
            <button
              onClick={() => setCurrentChapterIndex(0)}
              className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center space-x-3 transition-colors ${
                currentChapterIndex === 0
                  ? 'bg-blue-950/40 border-l-2 border-blue-500 text-white font-medium'
                  : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
              }`}
            >
              <Award className="w-5 h-5 text-blue-500" />
              <span className="text-xs truncate">Cover Page</span>
            </button>

            <div className="px-3 py-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2">
              eBook Curriculum ({chaptersData.length} Chapters)
            </div>

            {/* Chapters list */}
            {filteredChapters.map((chap) => {
              const chapKey = chap.id;
              const isChapterSelected = currentChapterIndex === chap.id;

              // Calculate complete percentage of this chapter
              const stepKeys = chap.actionableSteps.map((_, i) => `${chap.id}-${i}`);
              const completedInChapter = stepKeys.filter((k) => completedSteps[k]).length;
              const chapPercent = chap.actionableSteps.length > 0
                ? Math.round((completedInChapter / chap.actionableSteps.length) * 100)
                : 0;

              return (
                <button
                  key={chapKey}
                  onClick={() => setCurrentChapterIndex(chap.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors group relative ${
                    isChapterSelected
                      ? 'bg-blue-950/40 border-l-2 border-blue-500 text-white font-medium'
                      : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 truncate">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-900/30 text-blue-400 font-mono">
                        C.{chap.id}
                      </span>
                      <span className="text-xs text-left truncate">{chap.title}</span>
                    </div>

                    {/* Check indicator or bookmark */}
                    {chapPercent === 100 ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 ml-1" />
                    ) : bookmarks.includes(chap.id) ? (
                      <Bookmark className="w-3.5 h-3.5 text-orange-400 shrink-0 ml-1 fill-orange-400" />
                    ) : null}
                  </div>
                </button>
              );
            })}

            <div className="px-3 py-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2">
              Graduation & Bonus Settings
            </div>

            {/* Bonus Section Item */}
            <button
              onClick={() => setCurrentChapterIndex(16)}
              className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center space-x-3 transition-colors ${
                currentChapterIndex === 16
                  ? 'bg-blue-950/40 border-l-2 border-blue-500 text-white font-medium'
                  : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
              <span className="text-xs truncate">Bonus Resources</span>
            </button>

            {/* Graduation / Certificate Item */}
            <button
              onClick={() => setCurrentChapterIndex(17)}
              className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center space-x-3 transition-colors ${
                currentChapterIndex === 17
                  ? 'bg-blue-950/40 border-l-2 border-blue-500 text-white font-medium'
                  : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-300'
              }`}
            >
              <Award className="w-5 h-5 text-amber-500" />
              <span className="text-xs truncate">Graduate Certificate</span>
            </button>
          </div>

          {/* User badge */}
          <div className="p-4 border-t border-blue-950/30 bg-[#060a10] flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-blue-900/40 rounded-full border border-blue-700/30 flex items-center justify-center font-bold text-blue-400">
                AI
              </div>
              <div className="truncate max-w-[150px]">
                <p className="font-semibold text-slate-200">Standard Reader</p>
                <p className="text-[10px] text-slate-500">yassinmohamady345@gmail.com</p>
              </div>
            </div>
          </div>
        </aside>

        {/* EREADER VIEWPORT */}
        <main className="flex-1 overflow-y-auto bg-[#070b11] p-4 md:p-8 flex flex-col">
          
          <div className={`mx-auto w-full transition-all duration-300 flex-1 flex flex-col justify-between ${
            compactMode ? 'max-w-3xl' : 'max-w-5xl'
          }`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChapterIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex-1 flex flex-col"
              >
                {/* RENDER COVER PAGE (Chapter index = 0) */}
            {currentChapterIndex === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="max-w-4xl w-full bg-slate-950/10 border border-blue-900/20 rounded-3xl p-6 md:p-12 relative overflow-hidden backdrop-blur-subtle">
                  
                  {/* Glowing background shapes */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

                  <div className="mb-4">
                    <span className="px-4 py-1.5 rounded-full bg-blue-950/70 border border-blue-800/40 text-blue-400 text-xs tracking-wider uppercase font-semibold">
                      ⚡ MODERN AI INTERACTIVE EBOOK & WORKBOOK
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white mb-6 leading-tight">
                    Build Your First <span className="bg-gradient-to-r from-blue-400 via-white to-blue-500 bg-clip-text text-transparent">AI Agent</span>
                  </h1>

                  <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 font-sans">
                    A Beginner's Complete Guide to Building Smart, Autonomous AI Agents from Zero to Advanced Level.
                  </p>

                  {/* Illustrated Cover Photo */}
                  <div className="relative max-w-2xl mx-auto mb-10 overflow-hidden rounded-2xl border border-blue-950/60 shadow-2xl">
                    <img
                      src={eBookImages.cover}
                      alt="Build Your First AI Agent - EBook Cover"
                      className="w-full aspect-video object-cover transition-transform duration-700 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 right-4 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-blue-950/50 text-[10px] uppercase tracking-wider font-mono text-slate-300">
                      Chapter 1-15 Visual Curriculum
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left mb-8">
                    <div className="bg-[#090f19] p-4 rounded-xl border border-blue-950/40">
                      <p className="text-blue-400 font-mono text-xs font-semibold uppercase">CURRICULUM</p>
                      <p className="font-display font-bold text-slate-200 text-sm mt-1">15 Full Chapters</p>
                    </div>
                    <div className="bg-[#090f19] p-4 rounded-xl border border-blue-950/40">
                      <p className="text-blue-400 font-mono text-xs font-semibold uppercase">PRACTICALITY</p>
                      <p className="font-display font-bold text-slate-200 text-sm mt-1">Python Codes & Sandbox</p>
                    </div>
                    <div className="bg-[#090f19] p-4 rounded-xl border border-blue-950/40">
                      <p className="text-blue-400 font-mono text-xs font-semibold uppercase">PERSISTENCE</p>
                      <p className="font-display font-bold text-slate-200 text-sm mt-1">Checklists & Bookmarks</p>
                    </div>
                    <div className="bg-[#090f19] p-4 rounded-xl border border-blue-950/40">
                      <p className="text-blue-400 font-mono text-xs font-semibold uppercase">CREATABILITY</p>
                      <p className="font-display font-bold text-slate-200 text-sm mt-1">Graduation Credentials</p>
                    </div>
                  </div>

                  {/* Call to action */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={() => setCurrentChapterIndex(1)}
                      className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-xl text-white shadow-lg transition-all flex items-center space-x-2 md:text-base text-sm hover:shadow-blue-500/20"
                    >
                      <BookOpen className="w-5 h-5" />
                      <span>Start Reading Step-by-Step</span>
                    </button>
                    <button
                      onClick={() => setCurrentChapterIndex(17)}
                      className="px-6 py-3.5 bg-slate-900 hover:bg-slate-850 text-slate-300 border border-blue-950/40 rounded-xl transition-all flex items-center space-x-2"
                    >
                      <span>Jump to Graduation</span>
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* RENDER BONUS SECTION (Index = 16) */}
            {currentChapterIndex === 16 && (
              <div className="bg-slate-950/10 border border-blue-950/30 rounded-2xl p-6 md:p-8 space-y-6">
                <div>
                  <span className="px-2.5 py-1 text-[10px] font-semibold bg-purple-950/50 border border-purple-800/40 text-purple-400 rounded-md tracking-widest uppercase">
                    🎓 CHAPTER EXTRA — RESOURCE COMPENDIUM
                  </span>
                  <h1 className="text-2xl md:text-3xl font-display font-bold text-white mt-2">
                    {bonusSection.title}
                  </h1>
                  <p className="text-slate-400 text-sm mt-1">{bonusSection.subtitle}</p>
                </div>

                <div className="border-t border-blue-950/20 my-6"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Column 1: Best Tools & Orchestrators */}
                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-blue-400 text-sm uppercase tracking-wide flex items-center space-x-2">
                      <Wrench className="w-4 h-4" />
                      <span>Top Developer Frameworks & Tools</span>
                    </h3>
                    <div className="space-y-3">
                      {bonusSection.tools.map((tool, idx) => (
                        <div key={idx} className="bg-[#090f19] p-4 rounded-xl border border-blue-950/30">
                          <p className="font-bold text-slate-200 text-sm flex items-center justify-between">
                            <span>{tool.name}</span>
                            <span className="text-[10px] text-blue-400 uppercase font-mono bg-blue-900/10 px-2 py-0.5 rounded">
                              {tool.category}
                            </span>
                          </p>
                          <p className="text-slate-400 text-xs mt-1.5">{tool.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Communities and Trends */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-display font-bold text-blue-400 text-sm uppercase tracking-wide flex items-center space-x-2 mb-3">
                        <Users className="w-4 h-4" />
                        <span>Active Community Hubs</span>
                      </h3>
                      <div className="space-y-2">
                        {bonusSection.communities.map((comm, idx) => (
                          <div key={idx} className="bg-[#080d15] p-3 rounded-lg border border-blue-950/20">
                            <p className="font-bold text-slate-200 text-xs">{comm.name}</p>
                            <p className="text-slate-500 text-[11px] mt-0.5">{comm.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-blue-400 text-sm uppercase tracking-wide flex items-center space-x-2 mb-3">
                        <Cpu className="w-4 h-4" />
                        <span>Future AI Agent Trends</span>
                      </h3>
                      <div className="space-y-2">
                        {bonusSection.trends.map((item, idx) => (
                          <div key={idx} className="bg-[#080d15] p-3 rounded-lg border border-blue-950/20">
                            <p className="font-bold text-blue-300 text-xs">{item.trend}</p>
                            <p className="text-slate-500 text-[11px] mt-0.5">{item.details}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Return button */}
                <div className="pt-6 border-t border-blue-950/30 text-center">
                  <button
                    onClick={() => setCurrentChapterIndex(15)}
                    className="px-5 py-2.5 bg-blue-950/30 hover:bg-blue-950/50 text-slate-300 border border-blue-900/30 rounded-lg text-xs transition-colors"
                  >
                    ← Back to Chapter 15
                  </button>
                </div>
              </div>
            )}

            {/* RENDER GRADUATION CERTIFICATE (Index = 17) */}
            {currentChapterIndex === 17 && (
              <CertificateView
                recipientName={recipientName}
                setRecipientName={setRecipientName}
                endingSection={endingSection}
                globalProgressPercent={globalProgressPercent}
              />
            )}

            {/* RENDER CHAPTER CONTENT (Index = 1 to 15) */}
            {currentChapterIndex >= 1 && currentChapterIndex <= 15 && (
              (() => {
                const chap = chaptersData.find((c) => c.id === currentChapterIndex) || chaptersData[0];
                const quizSubmittedForChap = quizSubmitted[chap.id];
                const selectedAnsForChap = quizAnswers[chap.id];
                const isCorrect = selectedAnsForChap === chap.quiz?.correctIndex;

                return (
                  <article className="space-y-8 pb-12">
                    
                    {/* Chapter Header */}
                    <div className="bg-[#090f1a] border border-blue-950/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="px-2.5 py-0.5 rounded text-[10px] font-bold font-mono bg-blue-900/30 text-blue-400 uppercase tracking-wider">
                            Chapter {chap.id}
                          </span>
                          <button
                            onClick={() => toggleBookmark(chap.id)}
                            className="p-1 hover:bg-slate-900 rounded-md transition-colors"
                            title={bookmarks.includes(chap.id) ? "Remove bookmark" : "Add Bookmark"}
                          >
                            <Bookmark className={`w-4 h-4 ${bookmarks.includes(chap.id) ? 'text-orange-400 fill-orange-400' : 'text-slate-500 hover:text-slate-300'}`} />
                          </button>
                        </div>
                        <h1 className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight mt-1">
                          {chap.title}
                        </h1>
                        <p className="text-slate-400 text-sm">{chap.subtitle}</p>
                      </div>

                      {/* Icon */}
                      <div className="w-12 h-12 rounded-xl bg-blue-950/50 border border-blue-900/30 flex items-center justify-center text-blue-400 shadow-inner">
                        {renderIcon(chap.icon, "w-6 h-6")}
                      </div>
                    </div>

                    {/* Highly Interactive Chapter Visual Elements */}
                    <ChapterVis chapterId={chap.id} />

                    {/* Rendered sections */}
                    <div className="space-y-10">
                      {chap.sections.map((sec, secIdx) => (
                        <div key={secIdx} className="space-y-4">
                          <h2 className="text-xl font-display font-bold text-slate-200 tracking-tight flex items-center space-x-2">
                            <span className="text-blue-500 font-mono text-sm">#</span>
                            <span>{sec.title}</span>
                          </h2>

                          <div className="space-y-4">
                            {sec.content.map((para, paraIdx) => (
                              <p key={paraIdx} className="text-slate-300 text-sm md:text-base leading-relaxed font-sans">
                                {para}
                              </p>
                            ))}
                          </div>

                          {/* Render illustration if specified */}
                          {sec.illustrationId && (
                            <div className="my-6 max-w-2xl mx-auto rounded-xl overflow-hidden border border-blue-950/50 group shadow-lg">
                              <img
                                src={eBookImages[sec.illustrationId]}
                                alt={sec.title}
                                className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-102"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          )}

                          {/* Render custom diagram (Flow or Comparison) */}
                          {sec.diagram && (
                            <div className="my-6 bg-[#080d16] border border-blue-950/40 rounded-xl p-5 shadow-lg">
                              <p className="text-xs font-mono font-bold text-blue-400 tracking-wider uppercase mb-4 flex items-center space-x-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                                <span>VISUAL DIAGRAM: {sec.diagram.title}</span>
                              </p>

                              {/* Flow/Workflow Visual Nodes */}
                              {sec.diagram.type === 'flow' && sec.diagram.nodes && (
                                <div className="space-y-4">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                    {sec.diagram.nodes.map((node) => (
                                      <div
                                        key={node.id}
                                        className="bg-[#0b1120] p-3.5 rounded-xl border border-blue-950/40 flex flex-col space-y-1 hover:border-blue-500/30 transition-colors"
                                      >
                                        <div className="flex items-center space-x-2">
                                          <span className={`w-2 h-2 rounded-full ${
                                            node.type === 'brain' ? 'bg-blue-400' :
                                            node.type === 'memory' ? 'bg-purple-400' :
                                            node.type === 'tool' ? 'bg-amber-400' :
                                            node.type === 'input' ? 'bg-emerald-400' : 'bg-slate-400'
                                          }`}></span>
                                          <span className="font-display font-bold text-slate-200 text-xs">
                                            {node.label}
                                          </span>
                                        </div>
                                        {node.description && (
                                          <p className="text-[11px] text-slate-400">
                                            {node.description}
                                          </p>
                                        )}
                                      </div>
                                    ))}
                                  </div>

                                  {/* Render Flow Connections descriptions */}
                                  {sec.diagram.edges && (
                                    <div className="bg-slate-950/30 p-3 rounded-lg border border-blue-950/20 text-xs space-y-1 text-slate-500 font-mono">
                                      <span className="font-bold text-slate-400 block mb-1">Execution Pipeline Sequential Arrows:</span>
                                      {sec.diagram.edges.map((edge, eidx) => {
                                        const fromNode = sec.diagram?.nodes?.find(n => n.id === edge.from);
                                        const toNode = sec.diagram?.nodes?.find(n => n.id === edge.to);
                                        return (
                                          <div key={eidx} className="flex items-center space-x-2">
                                            <span className="text-blue-400">{fromNode?.label || edge.from}</span>
                                            <span className="text-slate-600">➔</span>
                                            <span className="text-slate-300">{toNode?.label || edge.to}</span>
                                            {edge.label && <span className="text-emerald-500">({edge.label})</span>}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Comparison Matrix Table */}
                              {sec.diagram.type === 'comparison' && sec.diagram.comparisonRows && (
                                <div className="overflow-x-auto rounded-lg border border-blue-950/30">
                                  <table className="w-full text-left text-xs">
                                    <thead className="bg-[#0c1223] text-blue-400 font-mono uppercase tracking-wider">
                                      <tr>
                                        <th className="p-3">Topic / Feature</th>
                                        <th className="p-3">Method A / Problem</th>
                                        <th className="p-3">Method B / Solution</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-blue-950/20">
                                      {sec.diagram.comparisonRows.map((row, rIdx) => (
                                        <tr key={rIdx} className="hover:bg-blue-950/10 transition-colors">
                                          <td className="p-3 font-semibold text-slate-200">{row.feature}</td>
                                          <td className="p-3 text-slate-400">
                                            <div className="font-medium text-slate-300 mb-0.5">{row.col1Label}</div>
                                            <div>{row.col1Value}</div>
                                          </td>
                                          <td className="p-3 text-slate-400">
                                            <div className="font-medium text-blue-400 mb-0.5">{row.col2Label}</div>
                                            <div className="text-slate-300">{row.col2Value}</div>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}

                            </div>
                          )}

                          {/* Render custom code highlight block */}
                          {sec.code && (
                            <div className="my-6 bg-[#0a0f1d] rounded-xl border border-blue-950/55 overflow-hidden shadow-xl">
                              <div className="bg-[#0e1628] px-4 py-2 flex items-center justify-between border-b border-blue-950/40">
                                <div className="flex items-center space-x-2">
                                  <Terminal className="w-4 h-4 text-blue-500" />
                                  <span className="font-mono text-xs text-slate-300 font-medium">
                                    {sec.code.filename || "setup.py"}
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleCopyCode(sec.code!.code, `${secIdx}`)}
                                  className="text-[11px] text-slate-400 hover:text-white transition-colors flex items-center space-x-1.5 bg-[#121c32] px-2.5 py-1 rounded"
                                >
                                  {copiedStates[`${secIdx}`] ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                                      <span className="text-emerald-400">Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Copy Code</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-300 leading-relaxed bg-[#060a12]">
                                <code>{sec.code.code}</code>
                              </pre>
                            </div>
                          )}

                          {/* Render custom warnings/tips callouts */}
                          {sec.callout && (
                            <div className={`p-4 rounded-xl border my-4 flex items-start space-x-3 text-xs leading-relaxed ${
                              sec.callout.type === 'tip' ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300' :
                              sec.callout.type === 'warning' ? 'bg-red-950/20 border-red-900/40 text-red-300' :
                              'bg-blue-950/30 border-blue-900/40 text-blue-300'
                            }`}>
                              <span className="p-1 rounded bg-blue-900/20 mr-1 mt-0.5">
                                <Sparkles className="w-4 h-4" />
                              </span>
                              <div>
                                <p className="font-bold uppercase tracking-wider mb-1">
                                  {sec.callout.title}
                                </p>
                                <p className="text-slate-400">
                                  {sec.callout.text}
                                </p>
                              </div>
                            </div>
                          )}

                        </div>
                      ))}
                    </div>

                    {/* INTERACTIVE WORKBENCH (Only Chapters 6 & 15 where scripts are presented) */}
                    {(chap.id === 6 || chap.id === 15) && (
                      <AgentSandbox />
                    )}

                    {/* ACTIONABLE GRADUATION STEPS CHECKLIST */}
                    {chap.actionableSteps.length > 0 && (
                      <div className="bg-slate-950/10 border border-blue-950/30 rounded-2xl p-6">
                        <div className="flex items-center space-x-2 mb-4">
                          <CheckCircle2 className="w-5 h-5 text-blue-500" />
                          <h3 className="font-display font-extrabold text-[#ffffff] text-xs uppercase tracking-wider">
                            Chapter {chap.id} Workbook Exercises
                          </h3>
                        </div>
                        <p className="text-slate-400 text-xs mb-4">
                          Complete these actionable exercises on your machine or notebook to lock in this chapter's lessons. Check them off below:
                        </p>

                        <div className="space-y-3">
                          {chap.actionableSteps.map((step, sIdx) => {
                            const stepKey = `${chap.id}-${sIdx}`;
                            const isCompleted = !!completedSteps[stepKey];

                            return (
                              <button
                                key={sIdx}
                                onClick={() => toggleStep(chap.id, sIdx)}
                                className="w-full text-left bg-[#090f19] hover:bg-slate-900/60 transition-all border border-blue-950/40 p-3.5 rounded-xl flex items-start space-x-3 cursor-pointer select-none"
                              >
                                <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  isCompleted ? 'bg-blue-600 border-blue-500' : 'border-blue-900/50'
                                }`}>
                                  {isCompleted && <Check className="w-3.5 h-3.5 text-white" />}
                                </div>
                                <div className="space-y-0.5">
                                  <p className={`text-xs font-semibold ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                                    {step.task}
                                  </p>
                                  <p className="text-[11px] text-slate-500">{step.description}</p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* CHAPTER MINI QUIZ CHALLENGE */}
                    {chap.quiz && (
                      <div className="bg-[#090f19] border border-blue-950/40 rounded-2xl p-6 space-y-4">
                        <div className="flex items-center space-x-2">
                          <HelpCircle className="w-5 h-5 text-blue-500" />
                          <h3 className="font-display font-extrabold text-slate-200 text-xs uppercase tracking-wider">
                            Chapter {chap.id} Master Examination
                          </h3>
                        </div>

                        <p className="text-slate-300 text-xs font-medium">
                          {chap.quiz.question}
                        </p>

                        <div className="space-y-2">
                          {chap.quiz.options.map((opt, oIdx) => {
                            const isSelected = selectedAnsForChap === oIdx;
                            const showCorrect = quizSubmittedForChap && oIdx === chap.quiz?.correctIndex;
                            const showIncorrect = quizSubmittedForChap && isSelected && oIdx !== chap.quiz?.correctIndex;

                            return (
                              <button
                                key={oIdx}
                                onClick={() => selectQuizOption(chap.id, oIdx)}
                                disabled={quizSubmittedForChap}
                                className={`w-full text-left p-3 rounded-lg text-xs leading-relaxed border transition-all ${
                                  showCorrect ? 'bg-emerald-950/30 border-emerald-500 text-emerald-300 font-medium' :
                                  showIncorrect ? 'bg-red-950/30 border-red-500 text-red-300 font-medium' :
                                  isSelected ? 'bg-blue-950/40 border-blue-500 text-white' :
                                  'bg-[#060a12] border-blue-950/20 text-slate-400 hover:bg-slate-900/55'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {/* Submission Controls */}
                        {!quizSubmittedForChap ? (
                          <div className="text-right">
                            <button
                              onClick={() => submitQuiz(chap.id)}
                              disabled={selectedAnsForChap === undefined}
                              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-xs font-semibold rounded-lg text-white transition-colors"
                            >
                              Grade Examination Answer
                            </button>
                          </div>
                        ) : (
                          <div className={`p-4 rounded-lg text-xs leading-relaxed border ${
                            isCorrect ? 'bg-emerald-950/10 border-emerald-900/30 text-emerald-400' : 'bg-red-950/10 border-red-900/30 text-red-400'
                          }`}>
                            <p className="font-bold mb-1">
                              {isCorrect ? "✓ EXCELLENT! That is correct." : "✗ INCORRECT. Better luck next time!"}
                            </p>
                            <p className="text-slate-400">
                              {chap.quiz.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                  </article>
                );
              })()
            )}

              </motion.div>
            </AnimatePresence>

            {/* LOWER ADAPTIVE NAVIGATION BAR */}
            <footer className="mt-auto border-t border-blue-950/20 pt-6 flex items-center justify-between text-xs text-slate-400 pb-12">
              <button
                onClick={() => setCurrentChapterIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentChapterIndex === 0}
                className="px-4 py-2 bg-blue-950/20 hover:bg-blue-950/55 disabled:opacity-30 disabled:cursor-not-allowed border border-blue-950/40 rounded-lg text-slate-300 transition-colors flex items-center space-x-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Lesson</span>
              </button>

              <div className="font-mono text-[10px] text-slate-500">
                {currentChapterIndex === 0 ? 'COVER PAGE' :
                 currentChapterIndex === 16 ? 'BONUS SECTION' :
                 currentChapterIndex === 17 ? 'EDUCATION GRADUATION' :
                 `CHAPTER ${currentChapterIndex} OF 15`}
              </div>

              <button
                onClick={() => setCurrentChapterIndex((prev) => Math.min(17, prev + 1))}
                disabled={currentChapterIndex === 17}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white transition-all flex items-center space-x-1"
              >
                <span>Next Lesson</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </footer>

          </div>
        </main>

      </div>
    </div>
  );
}
