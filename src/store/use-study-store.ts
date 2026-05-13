import { create } from 'zustand';
import { extractTextFromPDF } from '@/lib/pdf-helper';
import { analyzeKnowledgeGaps } from '@/lib/gemini';
import { saveAnalysis } from '@/app/actions/study-actions';

interface StudyState {
  // Data
  syllabus: string;
  materialsText: string[];
  analysisResult: any | null;
  
  // UI Status
  status: 'idle' | 'extracting' | 'analyzing' | 'saving' | 'completed' | 'error';
  progress: number; // 0 to 100
  errorMessage: string | null;

  // Actions
  setSyllabus: (text: string) => void;
  processFiles: (files: File[]) => Promise<void>;
  runAnalysis: (projectId: string) => Promise<void>;
  reset: () => void;
}

export const useStudyStore = create<StudyState>((set, get) => ({
  syllabus: '',
  materialsText: [],
  analysisResult: null,
  status: 'idle',
  progress: 0,
  errorMessage: null,

  setSyllabus: (text) => set({ syllabus: text }),

  processFiles: async (files) => {
    set({ status: 'extracting', progress: 0, errorMessage: null });
    const texts: string[] = [];
    
    try {
      for (let i = 0; i < files.length; i++) {
        const text = await extractTextFromPDF(files[i]);
        texts.push(text);
        set({ progress: Math.round(((i + 1) / files.length) * 100) });
      }
      set({ materialsText: texts, status: 'idle' });
    } catch (error) {
      set({ status: 'error', errorMessage: 'Lỗi khi bóc tách file PDF' });
    }
  },

  runAnalysis: async (projectId) => {
    const { syllabus, materialsText } = get();
    
    if (!syllabus || materialsText.length === 0) {
      set({ status: 'error', errorMessage: 'Thiếu đề cương hoặc tài liệu học tập' });
      return;
    }

    set({ status: 'analyzing', errorMessage: null });

    try {
      // 1. Combine all materials into one context
      const fullContext = materialsText.join('\n\n');
      
      // 2. Call Gemini AI
      const result = await analyzeKnowledgeGaps(syllabus, fullContext);
      
      set({ analysisResult: result, status: 'saving' });

      // 3. Save to Database via Server Action
      const saveResponse = await saveAnalysis(projectId, result);
      
      if (saveResponse.success) {
        set({ status: 'completed' });
      } else {
        throw new Error('Không thể lưu kết quả vào Database');
      }
    } catch (error: any) {
      set({ status: 'error', errorMessage: error.message || 'Lỗi trong quá trình phân tích' });
    }
  },

  reset: () => set({
    syllabus: '',
    materialsText: [],
    analysisResult: null,
    status: 'idle',
    progress: 0,
    errorMessage: null
  })
}));
