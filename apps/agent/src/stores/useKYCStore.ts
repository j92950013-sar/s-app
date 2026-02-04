import { create } from 'zustand';
import type { KYCSession, Document, QuestionnaireResponse } from '../types';

interface OCRResult {
  rawText: string;
  structured: Record<string, any>;
  confidence: number;
}

interface KYCState {
  activeSession: KYCSession | null;
  currentStep: number;
  documents: Document[];
  ocrResults: Record<string, OCRResult>;
  questionnaireResponses: QuestionnaireResponse[];

  // Actions
  startSession: (session: KYCSession) => void;
  setStep: (step: number) => void;
  addDocument: (doc: Document) => void;
  setOCRResult: (docType: string, result: OCRResult) => void;
  addQuestionnaireResponse: (response: QuestionnaireResponse) => void;
  updateSession: (data: Partial<KYCSession>) => void;
  clearSession: () => void;
}

export const useKYCStore = create<KYCState>((set) => ({
  activeSession: null,
  currentStep: 1,
  documents: [],
  ocrResults: {},
  questionnaireResponses: [],

  startSession: (session) =>
    set({
      activeSession: session,
      currentStep: session.currentStep || 1,
      documents: [],
      ocrResults: {},
      questionnaireResponses: [],
    }),

  setStep: (step) =>
    set((state) => ({
      currentStep: step,
      activeSession: state.activeSession
        ? { ...state.activeSession, currentStep: step }
        : null,
    })),

  addDocument: (doc) =>
    set((state) => ({
      documents: [...state.documents, doc],
    })),

  setOCRResult: (docType, result) =>
    set((state) => ({
      ocrResults: { ...state.ocrResults, [docType]: result },
    })),

  addQuestionnaireResponse: (response) =>
    set((state) => ({
      questionnaireResponses: [...state.questionnaireResponses, response],
    })),

  updateSession: (data) =>
    set((state) => ({
      activeSession: state.activeSession ? { ...state.activeSession, ...data } : null,
    })),

  clearSession: () =>
    set({
      activeSession: null,
      currentStep: 1,
      documents: [],
      ocrResults: {},
      questionnaireResponses: [],
    }),
}));
