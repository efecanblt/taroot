import { User, AuthTokens, CreditBalance, Reading, CardOfTheDay } from './models';

// Common API Response
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
    action?: {
      type: string;
      url?: string;
    };
  };
}

// Auth API
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName?: string;
  dateOfBirth?: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
  credits: {
    balance: number;
    message?: string;
  };
}

// Content API
export interface DailyHoroscopeResponse {
  sign: string;
  date: string;
  horoscope: {
    overview: string;
    love: string;
    career: string;
    health: string;
    luckyNumbers: number[];
    luckyColor: string;
  };
  aiUpgrade: {
    available: boolean;
    cost: number;
    description: string;
  };
}

export interface CardOfTheDayResponse {
  date: string;
  card: CardOfTheDay;
  aiUpgrade: {
    available: boolean;
    cost: number;
    description: string;
  };
}

// Reading API
export interface TarotReadingRequest {
  question: string;
  spread: 'single' | 'three-card' | 'celtic-cross';
  selectedCards?: string[];
}

export interface TarotReadingResponse {
  reading: Reading;
  credits: {
    spent: number;
    remaining: number;
  };
}

// Credits API
export interface CreditBalanceResponse {
  balance: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
  lastUpdated: string;
}
