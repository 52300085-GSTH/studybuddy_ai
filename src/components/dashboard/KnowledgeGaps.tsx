'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface Gap {
  topic: string;
  missingReason: string;
  priority: 'High' | 'Medium' | 'Low';
}

interface KnowledgeGapsProps {
  gaps: Gap[];
}

export const KnowledgeGaps: React.FC<KnowledgeGapsProps> = ({ gaps }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-900/20 dark:border-rose-800/50 dark:text-rose-400';
      case 'Medium': return 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800/50 dark:text-amber-400';
      default: return 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800/50 dark:text-blue-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="text-rose-500" size={24} />
          Lỗ hổng kiến thức cần chú ý
        </h3>
        <span className="text-sm text-zinc-500 font-medium">{gaps.length} mục phát hiện</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gaps.map((gap, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl hover:shadow-xl hover:shadow-rose-500/5 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-3">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getPriorityColor(gap.priority)}`}>
                {gap.priority === 'High' ? 'Ưu tiên cao' : gap.priority === 'Medium' ? 'Trung bình' : 'Tham khảo'}
              </span>
            </div>
            
            <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-rose-500 transition-colors">
              {gap.topic}
            </h4>
            
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {gap.missingReason}
            </p>

            <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center text-xs text-zinc-400 font-medium">
                <Info size={14} className="mr-1" />
                Dựa trên đối soát Syllabus và Slides đã tải lên
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
