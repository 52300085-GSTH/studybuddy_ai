'use client';

import React from 'react';
import { useStudyStore } from '@/store/use-study-store';
import { Overview } from '@/components/dashboard/Overview';
import { SyllabusBreakdown } from '@/components/dashboard/SyllabusBreakdown';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Settings,
  User,
  Upload,
  MessageCircle,
  FileText,
  Search,
  Plus
} from 'lucide-react';

export default function DashboardPage() {
  const { status, analysisResult, syllabus, setSyllabus, processFiles, runAnalysis, progress } = useStudyStore();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null; // Trả về null để tránh render trên Server

  const showResult = analysisResult !== null;

  // Mock modules if no result yet, to show the UI
  const displayModules = analysisResult?.gaps.map((gap: any) => ({
    title: gap.topic,
    concepts: [gap.missingReason],
    status: gap.priority === 'High' ? 'INCOMPLETE' : 'PARTIAL',
    progress: gap.priority === 'High' ? 30 : 60
  })) || [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-[#1e293b]">
      {/* LEFT SIDEBAR - SLIM */}
      <aside className="w-20 border-r border-zinc-200 bg-white flex flex-col items-center py-8 gap-10 sticky top-0 h-screen">
        <div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-900/20">S</div>
        <nav className="flex flex-col gap-6">
          <button className="p-3 bg-blue-50 text-blue-900 rounded-xl"><LayoutDashboard size={22} /></button>
          <button className="p-3 text-zinc-400 hover:text-blue-900 transition-all"><User size={22} /></button>
          <button className="p-3 text-zinc-400 hover:text-blue-900 transition-all"><Settings size={22} /></button>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col lg:flex-row">
        {/* CENTER CONTENT */}
        <div className="flex-1 p-8 lg:p-12 overflow-y-auto">
          <header className="mb-10 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black text-blue-900 tracking-tight">StudyBuddy AI: Knowledge Audit</h1>
            </div>
            <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-full border border-zinc-100 shadow-sm">
              <Search size={18} className="text-zinc-400" />
              <input type="text" placeholder="Search modules..." className="bg-transparent outline-none text-sm w-48 font-medium" />
            </div>
          </header>

          <AnimatePresence mode="wait">
            {!showResult && status !== 'analyzing' ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="bg-white p-8 rounded-[32px] border border-zinc-100 shadow-sm">
                  <h3 className="text-blue-900 font-bold mb-4 flex items-center gap-2">
                    <FileText size={18} /> Syllabus Definition
                  </h3>
                  <textarea
                    value={syllabus}
                    onChange={(e) => setSyllabus(e.target.value)}
                    placeholder="Paste your syllabus content here to begin the knowledge audit..."
                    className="w-full h-48 p-4 bg-zinc-50 rounded-2xl outline-none focus:ring-2 ring-blue-100 transition-all text-sm font-medium"
                  />
                  <button
                    onClick={() => runAnalysis('temp-id')}
                    disabled={!syllabus}
                    className="mt-4 px-8 py-3 bg-blue-900 text-white rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                  >
                    Run Audit
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Overview
                  coverage={analysisResult?.coveragePercentage || 0}
                  gapCount={analysisResult?.gaps.length || 0}
                  priorityCount={analysisResult?.gaps.filter((g: any) => g.priority === 'High').length || 0}
                />
                <SyllabusBreakdown modules={displayModules} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT SIDEBAR - UPLOAD */}
        <aside className="w-full lg:w-80 bg-white border-l border-zinc-100 p-8 flex flex-col gap-8 sticky top-0 h-screen">
          <div>
            <h3 className="text-zinc-900 font-bold mb-6 text-lg">Upload Material</h3>
            <div className="relative group">
              <input type="file" multiple accept=".pdf" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
              <div className="w-full aspect-square border-2 border-dashed border-cyan-100 rounded-[32px] bg-cyan-50/30 flex flex-col items-center justify-center group-hover:border-cyan-400 transition-all p-6 text-center">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-cyan-500 mb-4">
                  <Upload size={24} />
                </div>
                <p className="text-sm font-bold text-zinc-800">Drag and drop zone</p>
              </div>
            </div>
          </div>

          {status === 'extracting' && (
            <div className="bg-cyan-50 p-4 rounded-2xl border border-cyan-100">
              <p className="text-[10px] font-black text-cyan-600 uppercase mb-2">Processing PDFs {progress}%</p>
              <div className="h-1 bg-cyan-100 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          )}

          {status === 'analyzing' && (
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 animate-pulse">
              <p className="text-[10px] font-black text-blue-600 uppercase">AI Knowledge Audit in progress...</p>
            </div>
          )}

          <div className="mt-auto">
            <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100 flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Plus size={16} className="text-zinc-400" />
              </div>
              <span className="text-xs font-bold text-zinc-500">Add New Module</span>
            </div>
          </div>
        </aside>
      </main>

      {/* FLOATING CHAT BUTTON */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-blue-600/40 hover:scale-110 transition-transform z-50">
        <MessageCircle size={28} fill="white" />
      </button>
    </div>
  );
}
