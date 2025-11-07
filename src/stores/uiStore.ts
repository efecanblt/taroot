import { create } from 'zustand';

interface UIState {
  // State
  isLoadingOverlay: boolean;
  loadingMessage: string | null;
  toastMessage: string | null;
  toastType: 'success' | 'error' | 'info' | null;

  // Actions
  showLoading: (message?: string) => void;
  hideLoading: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Initial state
  isLoadingOverlay: false,
  loadingMessage: null,
  toastMessage: null,
  toastType: null,

  // Loading overlay
  showLoading: (message = 'Loading...') => {
    set({
      isLoadingOverlay: true,
      loadingMessage: message,
    });
  },

  hideLoading: () => {
    set({
      isLoadingOverlay: false,
      loadingMessage: null,
    });
  },

  // Toast notifications
  showToast: (message, type) => {
    set({
      toastMessage: message,
      toastType: type,
    });

    // Auto-hide after 3 seconds
    setTimeout(() => {
      set({
        toastMessage: null,
        toastType: null,
      });
    }, 3000);
  },

  hideToast: () => {
    set({
      toastMessage: null,
      toastType: null,
    });
  },
}));
