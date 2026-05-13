'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Text } from 'recharts';
import { motion } from 'framer-motion';

interface OverviewProps {
  coverage: number;
  summary: string;
}

export const Overview: React.FC<OverviewProps> = ({ coverage, summary }) => {
  const data = [
    { name: 'Covered', value: coverage },
    { name: 'Missing', value: 100 - coverage },
  ];

  const COLORS = ['#10b981', '#f43f5e']; // Emerald-500 and Rose-500

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Chart Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="col-span-1 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center min-h-[300px]"
      >
        <h3 className="text-zinc-500 text-sm font-medium mb-4 uppercase tracking-wider">Độ phủ kiến thức</h3>
        <div className="w-full h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-4xl font-bold text-zinc-900 dark:text-white">{coverage}%</span>
          </div>
        </div>
      </motion.div>

      {/* Summary Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="col-span-1 md:col-span-2 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-center"
      >
        <h3 className="text-zinc-500 text-sm font-medium mb-4 uppercase tracking-wider">Tóm tắt phân tích</h3>
        <p className="text-xl md:text-2xl font-semibold text-zinc-800 dark:text-zinc-100 leading-relaxed">
          {summary || "Đang chờ dữ liệu phân tích từ AI..."}
        </p>
        <div className="mt-6 flex gap-4">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">Đã bao phủ</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <span className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">Cần bổ sung</span>
            </div>
        </div>
      </motion.div>
    </div>
  );
};
