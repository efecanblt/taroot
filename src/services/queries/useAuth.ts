import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/auth';
import { useAuthStore } from '@/stores/authStore';
import { useCreditsStore } from '@/stores/creditsStore';
import { LoginRequest, RegisterRequest } from '@/types/api';
import { useRouter } from 'expo-router';

export function useLogin() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const updateBalance = useCreditsStore((state) => state.updateBalance);

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: async (response) => {
      await setAuth(
        response.user,
        response.tokens.accessToken,
        response.tokens.refreshToken
      );
      updateBalance(response.credits.balance);
      router.replace('/(tabs)');
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const updateBalance = useCreditsStore((state) => state.updateBalance);

  return useMutation({
    mutationFn: (data: RegisterRequest) => authApi.register(data),
    onSuccess: async (response) => {
      await setAuth(
        response.user,
        response.tokens.accessToken,
        response.tokens.refreshToken
      );
      updateBalance(response.credits.balance);
      router.replace('/(tabs)');
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: async () => {
      await logout();
      router.replace('/login');
    },
  });
}
