import { create } from 'zustand';
import { LegalCase, PredictionResult, CaseStats } from '../types/case';
import axios from 'axios';

interface CaseStore {
  cases: LegalCase[];
  currentCase: LegalCase | null;
  isLoading: boolean;
  error: string | null;
  backendUrl: string;

  // Actions
  setBackendUrl: (url: string) => void;
  fetchCases: () => Promise<void>;
  getCase: (id: number) => Promise<void>;
  createCase: (caseData: Omit<LegalCase, 'id'>) => Promise<void>;
  updateCase: (id: number, caseData: Partial<LegalCase>) => Promise<void>;
  deleteCase: (id: number) => Promise<void>;
  predictCase: (caseData: LegalCase) => Promise<PredictionResult>;
  getStats: () => Promise<CaseStats>;
  clearError: () => void;
}

export const useCaseStore = create<CaseStore>((set, get) => ({
  cases: [],
  currentCase: null,
  isLoading: false,
  error: null,
  backendUrl: 'http://localhost:8000',

  setBackendUrl: (url: string) => set({ backendUrl: url }),

  fetchCases: async () => {
    set({ isLoading: true, error: null });
    try {
      const { backendUrl } = get();
      const response = await axios.get(`${backendUrl}/api/cases`);
      set({ cases: response.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  getCase: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const { backendUrl } = get();
      const response = await axios.get(`${backendUrl}/api/cases/${id}`);
      set({ currentCase: response.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  createCase: async (caseData: Omit<LegalCase, 'id'>) => {
    set({ isLoading: true, error: null });
    try {
      const { backendUrl } = get();
      const response = await axios.post(`${backendUrl}/api/cases`, caseData);
      set((state) => ({
        cases: [...state.cases, response.data],
        currentCase: response.data,
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  updateCase: async (id: number, caseData: Partial<LegalCase>) => {
    set({ isLoading: true, error: null });
    try {
      const { backendUrl } = get();
      const response = await axios.put(`${backendUrl}/api/cases/${id}`, caseData);
      set((state) => ({
        cases: state.cases.map((c) => (c.id === id ? response.data : c)),
        currentCase: response.data,
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  deleteCase: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const { backendUrl } = get();
      await axios.delete(`${backendUrl}/api/cases/${id}`);
      set((state) => ({
        cases: state.cases.filter((c) => c.id !== id),
        currentCase: null,
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  predictCase: async (caseData: LegalCase): Promise<PredictionResult> => {
    set({ isLoading: true, error: null });
    try {
      const { backendUrl } = get();
      const response = await axios.post(`${backendUrl}/api/predict`, caseData);
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  getStats: async (): Promise<CaseStats> => {
    try {
      const { backendUrl } = get();
      const response = await axios.get(`${backendUrl}/api/stats`);
      return response.data;
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
