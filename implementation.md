# Implementation Plan - StudyBuddy AI

StudyBuddy AI is a "Knowledge Audit System" designed to help students identify what's missing from their study materials (Slides/Notes) based on their official Syllabus. It uses Gemini 1.5 Flash for grounded analysis and client-side PDF processing for speed.

## User Review Required

> [!IMPORTANT]
> **Database Choice**: For a "real-world practical" system that is extensible, I recommend using **Supabase (PostgreSQL)** for the database and **Next.js Server Actions** for the logic. This allows users to save their progress across devices.
> **AI Grounding**: We will use a strict system prompt to ensure Gemini *only* uses the provided context.

## Proposed Architecture

### 1. Database Schema (Prisma/PostgreSQL)
We need to store the analysis results and metadata, but not necessarily the full PDF text (which can be huge).

- **User**: Basic auth.
- **Project**: Represents a subject/course.
- **AnalysisResult**: Stores the JSON output from Gemini (coverage %, gaps, priorities).
- **Material**: Metadata about uploaded files (names, sizes).

### 2. Service Layer Architecture
- **`PDFService` (Client-side)**: Uses `pdfjs-dist` to extract text.
- **`AIService` (Server-side)**: Handles prompt engineering and Gemini API calls.
- **`Store` (Zustand)**: Manages global state (current syllabus, extracted material text, analysis status).

### 3. UI/UX Design (Premium & Modern)
- **Dashboard First**: A central hub showing "Knowledge Coverage" at a glance.
- **Visual Feedback**: Use color-coded cards (Green: Covered, Red: Missing, Yellow: Brief/Needs more detail).
- **Interactive Chat**: A sidebar chat that only answers based on the uploaded context.

---

## Proposed Changes

### [Database]
#### [NEW] [schema.prisma](file:///c:/Users/ngoqu/studybuddy-ai/prisma/schema.prisma)
Define models for `Project`, `Analysis`, and `Material`.

### [Frontend - State Management]
#### [NEW] [use-study-store.ts](file:///c:/Users/ngoqu/studybuddy-ai/src/store/use-study-store.ts)
Zustand store to hold extracted text and analysis results.

### [Frontend - Components]
#### [MODIFY] [AnalysisCard.tsx](file:///c:/Users/ngoqu/studybuddy-ai/src/components/dashboard/AnalysisCard.tsx)
Build a premium card component to show coverage statistics.
#### [NEW] [FileUploader.tsx](file:///c:/Users/ngoqu/studybuddy-ai/src/components/dashboard/FileUploader.tsx)
Modern drag-and-drop zone with PDF processing feedback.

### [Backend - AI Logic]
#### [MODIFY] [gemini.ts](file:///c:/Users/ngoqu/studybuddy-ai/src/lib/gemini.ts)
Implement the `analyzeGaps` function with structured JSON output.

---

## Verification Plan

### Automated Tests
- Test PDF text extraction with sample files.
- Validate Gemini JSON response schema using `zod`.

### Manual Verification
1. Upload a sample Syllabus and a partial Slide set.
2. Verify that the dashboard correctly identifies the missing sections.
3. Check if the AI chat refuses to answer questions not present in the context.
