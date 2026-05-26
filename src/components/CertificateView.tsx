/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Award,
  Printer,
  Sparkles,
  Bookmark,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface CertificateViewProps {
  recipientName: string;
  setRecipientName: (name: string) => void;
  endingSection: {
    title: string;
    subtitle: string;
    content: string[];
    actionPlan: { step: string; detail: string }[];
  };
  globalProgressPercent: number;
}

export default function CertificateView({
  recipientName,
  setRecipientName,
  endingSection,
  globalProgressPercent
}: CertificateViewProps) {
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-950/10 border border-blue-950/30 rounded-2xl p-6 md:p-8 space-y-6">
      
      {/* Top congrats card */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-blue-950/20 pb-5">
        <div>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 text-[10px] font-semibold bg-amber-950/50 border border-amber-800/40 text-amber-400 rounded-md tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-400 shrink-0" />
            <span>CONGRATS GRADUATE! — EARN YOUR CERTIFICATE OF MASTERY</span>
          </span>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white mt-3">
            {endingSection.title}
          </h1>
          <p className="text-slate-400 text-sm mt-1">{endingSection.subtitle}</p>
        </div>
        
        {/* Progress badge */}
        <div className="bg-[#0c1223] px-4 py-3 rounded-xl border border-blue-950/30 text-center md:text-right">
          <p className="text-[10px] uppercase font-mono text-slate-500 font-bold">Total eBook Progress</p>
          <p className="text-2xl font-display font-extrabold text-white mt-1">
            {globalProgressPercent}% <span className="text-xs text-slate-500 font-mono font-normal">Task Completion</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left instructions panel - Col 5 */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-3">
            {endingSection.content.map((para, idx) => (
              <p key={idx} className="text-xs text-slate-350 leading-relaxed font-sans">
                {para}
              </p>
            ))}
          </div>

          <div className="bg-[#090f19] p-4 rounded-xl border border-blue-950/30 space-y-3">
            <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider">
              1. Type Your Professional Name:
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g. Yassin Mohamady"
              className="w-full bg-[#10192a] border border-blue-950/40 rounded-lg px-3 py-2 text-sm text-slate-105 placeholder-slate-600 focus:outline-none focus:border-blue-500 text-slate-100"
            />
            <p className="text-[10px] text-slate-500 leading-normal">
              Type your full name exactly as you would like it to appear on your printable academic diploma certificate credential.
            </p>
          </div>

          <div className="bg-[#090f19]/60 p-4 rounded-xl border border-blue-950/20">
            <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2.5">What to build first:</p>
            <div className="space-y-3">
              {endingSection.actionPlan.map((pt, i) => (
                <div key={i} className="text-xs flex items-start space-x-2">
                  <span className="text-indigo-400 font-mono font-bold shrink-0">{pt.step.split('.')[0]}.</span>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-slate-300">{pt.step.replace(/^\d+\.\s*/, '')}</p>
                    <p className="text-[10px] text-slate-500">{pt.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handlePrint}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer hover:shadow-blue-500/10"
          >
            <Printer className="w-4 h-4 fill-white" />
            <span>Print or Save Completion Credential (PDF)</span>
          </button>
        </div>

        {/* Right certificate visual panel - Col 7 */}
        <div className="lg:col-span-7 flex items-center justify-center">
          <div className="w-full bg-[#05080e] border-4 border-double border-blue-500/30 p-6 md:p-8 rounded-2xl text-center relative overflow-hidden shadow-2xl transition-all hover:border-blue-500/50">
            {/* Double border accents */}
            <div className="absolute top-2 left-2 bottom-2 right-2 border border-blue-950/10 rounded-xl pointer-events-none"></div>

            {/* Corner retro angles */}
            <div className="absolute top-1 left-1 w-12 h-12 border-t border-l border-blue-400/20"></div>
            <div className="absolute top-1 right-1 w-12 h-12 border-t border-r border-blue-400/20"></div>
            <div className="absolute bottom-1 left-1 w-12 h-12 border-b border-l border-blue-400/20"></div>
            <div className="absolute bottom-1 right-1 w-12 h-12 border-b border-r border-blue-400/20"></div>

            <span className="text-[9px] font-mono uppercase tracking-widest text-blue-400 font-bold block mb-4">
              O F F I C I A L   C E R T I F I C A T E   O F   A C C O M P L I S H M E N T
            </span>

            <h2 className="font-display font-medium text-slate-500 text-[10px] uppercase tracking-wider mb-2">
              THIS ACADEMIC CONGRATULATORY CREDENTIAL IS HEREBY CONFERRED UPON
            </h2>

            <h3 className="text-xl md:text-3xl font-display font-extrabold text-white my-3 tracking-wide italic border-b border-blue-950/40 pb-2.5 inline-block px-10">
              {recipientName || "AI Pioneer"}
            </h3>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto mb-5">
              for completing the rigorous textbook modules, coding sandboxes, interactive examination quizzes, and workflow automation exercises in
            </p>

            <h4 className="font-display font-extrabold text-xs md:text-sm text-blue-500 uppercase tracking-widest mb-6">
              AI Agent Software Architect & Automation Specialist
            </h4>

            <div className="grid grid-cols-2 gap-4 border-t border-blue-950/20 pt-5">
              <div className="text-left text-[9px] text-slate-500 font-mono space-y-0.5">
                <p>ISSUE DATE: <span className="text-slate-300 font-bold">MAY 15, 2026</span></p>
                <p>CREDENTIAL ID: <span className="text-amber-500 font-bold">AID-08-991206</span></p>
                <p>COURSE STATUS: <span className="text-emerald-500 font-bold">100% COMPLETE</span></p>
              </div>
              <div className="text-right flex flex-col items-end justify-center">
                <div className="h-5 w-24 border-b border-slate-700/60 mb-1 relative flex items-center justify-end">
                  <span className="text-[10px] font-mono text-indigo-400 italic font-bold">Autonoloops</span>
                </div>
                <span className="text-[8px] uppercase text-slate-500 font-mono tracking-wider">AI ACADEMY FACULTY DIRECTOR</span>
              </div>
            </div>

            {/* Seal background illustration */}
            <div className="absolute top-4 right-4 text-amber-500/5 select-none pointer-events-none">
              <Award className="w-16 h-16 animate-pulse" />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
