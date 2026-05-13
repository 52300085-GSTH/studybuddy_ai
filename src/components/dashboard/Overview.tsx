'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { AlertCircle, Star } from 'lucide-react';

interface OverviewProps {
  coverage: number;
  gapCount: number;
  priorityCount: number;
}

export const Overview: React.FC<OverviewProps> = ({ coverage, gapCount, priorityCount }) => {
  const data = [
    { name: 'Covered', value: coverage },
    { name: 'Remaining', value: 100 - coverage },
  ];

  const COLORS = ['#06b6d4', '#e2e8f0']; // Cyan and Light Gray

  return (
    <div className="space-y-4">
      <h3 className="text-zinc-500 text-sm font-bold uppercase tracking-widest px-2">Current Knowledge Coverage</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-4 bg-white p-8 rounded-[32px] border border-zinc-100 flex items-center justify-center relative shadow-sm"
        >
          <div className="w-48 h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="none"
                  startAngle={90}
                  endAngle={-270}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-5xl font-black text-zinc-900">{coverage}%</span>
              <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-tighter">Covered</span>
            </div>
          </div>
        </motion.div>

        {/* Identified Gaps Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-4 blue-gradient-card p-8 rounded-[32px] flex flex-col justify-between relative overflow-hidden"
        >
          <div className="z-10">
            <h4 className="text-blue-100 text-sm font-bold opacity-80">Identified Gaps</h4>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-black">{gapCount}</span>
            </div>
            <p className="text-blue-100 text-sm font-medium mt-2">Critical Concept Gaps</p>
          </div>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-20">
            <AlertCircle size={80} strokeWidth={3} />
          </div>
        </motion.div>

        {/* Prioritized Review Items Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 bg-[#60a5fa] text-white p-8 rounded-[32px] flex flex-col justify-between relative overflow-hidden"
        >
          <div className="z-10">
            <h4 className="text-blue-50 text-sm font-bold opacity-80">Prioritized Review Items</h4>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-black">{priorityCount}</span>
            </div>
            <p className="text-blue-50 text-sm font-medium mt-2">High Priority Topics</p>
          </div>
          <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-20">
            <Star size={80} fill="currentColor" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
