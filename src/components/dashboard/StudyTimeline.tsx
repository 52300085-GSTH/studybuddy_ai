'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';

interface TimelineStep {
  day: number;
  tasks: string[];
}

interface StudyTimelineProps {
  timeline: TimelineStep[];
}

export const StudyTimeline: React.FC<StudyTimelineProps> = ({ timeline }) => {
  return (
    <div className="space-y-8 mt-12 pb-20">
      <div className="flex items-center gap-3">
        <Calendar className="text-emerald-500" size={28} />
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
          Lộ trình học tập đề xuất (7 ngày)
        </h3>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-zinc-100 dark:bg-zinc-800 hidden md:block"></div>

        <div className="space-y-12">
          {timeline.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col md:flex-row gap-8 items-start"
            >
              {/* Day marker */}
              <div className="z-10 flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-emerald-500/30">
                {step.day}
              </div>

              <div className="flex-1 bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800 hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={16} className="text-zinc-400" />
                  <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Ngày {step.day}</span>
                </div>

                <ul className="space-y-3">
                  {step.tasks.map((task, tIndex) => (
                    <li key={tIndex} className="flex items-start gap-3 group">
                      <div className="mt-1 flex-shrink-0">
                        <CheckCircle2 size={18} className="text-emerald-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                        {task}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
