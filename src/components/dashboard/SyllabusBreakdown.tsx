'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Module {
  title: string;
  concepts: string[];
  status: 'COMPLETED' | 'PARTIAL' | 'INCOMPLETE';
  progress: number; // 0 to 100
}

interface SyllabusBreakdownProps {
  modules: Module[];
}

export const SyllabusBreakdown: React.FC<SyllabusBreakdownProps> = ({ modules }) => {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-blue-900 text-white';
      case 'PARTIAL': return 'bg-blue-400 text-white';
      case 'INCOMPLETE': return 'bg-cyan-400 text-white';
      default: return 'bg-zinc-200 text-zinc-600';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-blue-900';
      case 'PARTIAL': return 'bg-blue-400';
      case 'INCOMPLETE': return 'bg-cyan-400';
      default: return 'bg-zinc-300';
    }
  };

  return (
    <div className="mt-12">
      <div className="flex justify-between items-center mb-6 px-2">
        <h3 className="text-blue-900 text-sm font-black uppercase tracking-widest">Syllabus Coverage Breakdown</h3>
        <div className="flex gap-12">
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Status</span>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Status</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {modules.map((module, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-6 rounded-[28px] border border-zinc-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-sm font-bold text-zinc-800 pr-16 leading-tight">
                {module.title}
              </h4>
              <span className={`absolute right-4 top-4 px-2 py-1 rounded-full text-[8px] font-black tracking-tighter ${getStatusStyle(module.status)}`}>
                {module.status}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter mb-2">Concepts</p>
                <ul className="space-y-1.5">
                  {module.concepts.map((concept, cIndex) => (
                    <li key={cIndex} className="text-xs text-zinc-600 font-medium leading-tight flex gap-2">
                        <span className="text-zinc-300">•</span>
                        {concept}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Progress Bar */}
              <div className="pt-2">
                 <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getProgressColor(module.status)} transition-all duration-500`}
                      style={{ width: `${module.progress}%` }}
                    />
                 </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
