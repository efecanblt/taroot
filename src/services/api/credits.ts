import apiClient from './client';
import { ApiResponse, CreditBalanceResponse } from '@/types/api';
import { CreditTransaction, CreditPackage } from '@/types/models';

export const creditsApi = {
  // Get credit balance
  getBalance: async (): Promise<CreditBalanceResponse> => {
    const response = await apiClient.get<ApiResponse<CreditBalanceResponse>>(
      '/credits/balance'
    );
    return response.data.data;
  },

  // Get credit history
  getHistory: async (params?: {
    limit?: number;
    offset?: number;
  }): Promise<{ transactions: CreditTransaction[]; total: number }> => {
    const response = await apiClient.get<
      ApiResponse<{ transactions: CreditTransaction[]; total: number }>
    >('/credits/history', { params });
    return response.data.data;
  },

  // Get available credit packages
  getPackages: async (): Promise<{ packages: CreditPackage[] }> => {
    const response = await apiClient.get<
      ApiResponse<{ packages: CreditPackage[] }>
    >('/credits/packages');
    return response.data.data;
  },
};
