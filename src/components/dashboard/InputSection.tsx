'use client';

import React, { useCallback } from 'react';
import { useStudyStore } from '@/store/use-study-store';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Sparkles, Loader2, X } from 'lucide-react';

export const InputSection = () => {
  const { 
    syllabus, 
    setSyllabus, 
    processFiles, 
    runAnalysis, 
    status, 
    progress,
    errorMessage 
  } = useStudyStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const handleStartAnalysis = () => {
    // For now using a hardcoded project ID or generate one
    runAnalysis('temp-project-id');
  };

  const isLoading = status === 'extracting' || status === 'analyzing' || status === 'saving';

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Bắt đầu <span className="text-emerald-500">Đối soát Tri thức</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-xl mx-auto">
          Tải lên Đề cương (Syllabus) và tài liệu học tập của bạn để tìm ra những lỗ hổng kiến thức tiềm ẩn.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Syllabus Input */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <FileText size={16} /> 1. Đề cương học tập (Syllabus)
          </label>
          <textarea
            value={syllabus}
            onChange={(e) => setSyllabus(e.target.value)}
            placeholder="Dán nội dung Syllabus tại đây..."
            className="w-full h-64 p-6 bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl focus:border-emerald-500 outline-none transition-all resize-none text-zinc-800 dark:text-zinc-200"
          />
        </div>

        {/* File Upload */}
        <div className="space-y-4">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
            <Upload size={16} /> 2. Tài liệu học tập (Slides/PDF)
          </label>
          <div className="relative group">
            <input
              type="file"
              multiple
              accept=".pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="w-full h-64 flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl group-hover:border-emerald-500 transition-all bg-white dark:bg-zinc-900">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-full text-emerald-500 mb-4 group-hover:scale-110 transition-transform">
                <Upload size={32} />
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 font-medium">Nhấn hoặc kéo thả PDF vào đây</p>
              <p className="text-xs text-zinc-400 mt-2">Hỗ trợ định dạng .PDF</p>
            </div>
          </div>
          
          {/* Progress bar for extraction */}
          <AnimatePresence>
            {status === 'extracting' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/30"
              >
                <div className="flex justify-between text-xs font-bold text-emerald-600 mb-2 uppercase">
                  <span>Đang bóc tách PDF...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-emerald-200 dark:bg-emerald-900/30 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-emerald-500"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex flex-col items-center pt-8">
        <button
          onClick={handleStartAnalysis}
          disabled={isLoading || !syllabus}
          className={`
            relative px-12 py-5 rounded-full font-bold text-white text-lg transition-all
            ${isLoading || !syllabus 
              ? 'bg-zinc-300 dark:bg-zinc-800 cursor-not-allowed' 
              : 'bg-zinc-900 dark:bg-emerald-600 hover:scale-105 active:scale-95 shadow-2xl shadow-emerald-500/20'}
          `}
        >
          <div className="flex items-center gap-3">
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span>{status === 'analyzing' ? 'AI đang đối soát...' : 'Đang xử lý...'}</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>Phân tích ngay</span>
              </>
            )}
          </div>
        </button>

        {errorMessage && (
          <p className="mt-4 text-rose-500 font-medium flex items-center gap-2">
            <X size={16} /> {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
};
