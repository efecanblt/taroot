import { create } from 'zustand';
import { User } from '@/types/models';
import {
  saveTokens,
  clearTokens,
  saveUser,
  clearUser,
  getAccessToken,
  getUser,
} from '@/utils/storage';

interface AuthState {
  // State
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  setAuth: (
    user: User,
    accessToken: string,
    refreshToken: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,

  // Set authentication (login/register)
  setAuth: async (user, accessToken, refreshToken) => {
    await saveTokens(accessToken, refreshToken);
    await saveUser(user);

    set({
      user,
      accessToken,
      refreshToken,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  // Logout
  logout: async () => {
    await clearTokens();
    await clearUser();

    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  // Restore session from storage (on app launch)
  restoreSession: async () => {
    try {
      const [accessToken, user] = await Promise.all([
        getAccessToken(),
        getUser(),
      ]);

      if (accessToken && user) {
        set({
          user,
          accessToken,
          refreshToken: null, // Will be fetched if needed
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Failed to restore session:', error);
      set({ isLoading: false });
    }
  },

  // Update user profile
  updateUser: (updatedFields) => {
    const currentUser = get().user;
    if (currentUser) {
      const newUser = { ...currentUser, ...updatedFields };
      saveUser(newUser);
      set({ user: newUser });
    }
  },
}));
