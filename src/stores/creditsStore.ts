import { create } from 'zustand';

interface CreditsState {
  // State
  balance: number;
  lastUpdated: Date | null;

  // Actions
  updateBalance: (newBalance: number) => void;
  decrementCredits: (amount: number) => void;
  incrementCredits: (amount: number) => void;
  invalidateBalance: () => void;
}

export const useCreditsStore = create<CreditsState>((set) => ({
  // Initial state
  balance: 0,
  lastUpdated: null,

  // Update balance (from API)
  updateBalance: (newBalance) => {
    set({
      balance: newBalance,
      lastUpdated: new Date(),
    });
  },

  // Decrement credits (optimistic update)
  decrementCredits: (amount) => {
    set((state) => ({
      balance: Math.max(0, state.balance - amount),
      lastUpdated: new Date(),
    }));
  },

  // Increment credits (after purchase)
  incrementCredits: (amount) => {
    set((state) => ({
      balance: state.balance + amount,
      lastUpdated: new Date(),
    }));
  },

  // Invalidate cache (force refresh)
  invalidateBalance: () => {
    set({ lastUpdated: null });
  },
}));
