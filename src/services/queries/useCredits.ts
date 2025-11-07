import { useQuery } from '@tanstack/react-query';
import { creditsApi } from '../api/credits';
import { useCreditsStore } from '@/stores/creditsStore';

export function useCreditBalance() {
  const updateBalance = useCreditsStore((state) => state.updateBalance);

  return useQuery({
    queryKey: ['credits', 'balance'],
    queryFn: async () => {
      const data = await creditsApi.getBalance();
      updateBalance(data.balance);
      return data;
    },
  });
}

export function useCreditHistory(limit = 20, offset = 0) {
  return useQuery({
    queryKey: ['credits', 'history', limit, offset],
    queryFn: () => creditsApi.getHistory({ limit, offset }),
  });
}

export function useCreditPackages() {
  return useQuery({
    queryKey: ['credits', 'packages'],
    queryFn: () => creditsApi.getPackages(),
  });
}
