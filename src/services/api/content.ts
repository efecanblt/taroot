import apiClient from './client';
import {
  ApiResponse,
  CardOfTheDayResponse,
  DailyHoroscopeResponse,
} from '@/types/api';
import { TarotCard } from '@/types/models';

export const contentApi = {
  // Get daily horoscope
  getDailyHoroscope: async (sign: string): Promise<DailyHoroscopeResponse> => {
    const response = await apiClient.get<ApiResponse<DailyHoroscopeResponse>>(
      `/content/daily-horoscope/${sign}`
    );
    return response.data.data;
  },

  // Get card of the day
  getCardOfTheDay: async (): Promise<CardOfTheDayResponse> => {
    const response = await apiClient.get<ApiResponse<CardOfTheDayResponse>>(
      '/content/card-of-the-day'
    );
    return response.data.data;
  },

  // Get all tarot cards
  getTarotCards: async (params?: {
    arcana?: 'major' | 'minor';
    limit?: number;
  }): Promise<{ cards: TarotCard[]; total: number }> => {
    const response = await apiClient.get<
      ApiResponse<{ cards: TarotCard[]; total: number }>
    >('/content/tarot-cards', { params });
    return response.data.data;
  },

  // Get single tarot card
  getTarotCard: async (id: string): Promise<TarotCard> => {
    const response = await apiClient.get<ApiResponse<TarotCard>>(
      `/content/tarot-cards/${id}`
    );
    return response.data.data;
  },
};
