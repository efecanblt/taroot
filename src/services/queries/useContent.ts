import { useQuery } from '@tanstack/react-query';
import { contentApi } from '../api/content';

export function useCardOfTheDay() {
  return useQuery({
    queryKey: ['content', 'card-of-the-day', new Date().toDateString()],
    queryFn: () => contentApi.getCardOfTheDay(),
    staleTime: 1000 * 60 * 60, // 1 hour (card changes daily)
  });
}

export function useDailyHoroscope(sign: string) {
  return useQuery({
    queryKey: ['content', 'horoscope', sign, new Date().toDateString()],
    queryFn: () => contentApi.getDailyHoroscope(sign),
    enabled: !!sign,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useTarotCards(arcana?: 'major' | 'minor') {
  return useQuery({
    queryKey: ['content', 'tarot-cards', arcana],
    queryFn: () => contentApi.getTarotCards({ arcana }),
  });
}
