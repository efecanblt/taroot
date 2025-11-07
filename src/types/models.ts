// User Types
export interface User {
  id: string;
  email: string;
  fullName: string | null;
  dateOfBirth: string | null;
  zodiacSign: string | null;
  avatarUrl: string | null;
  preferredLanguage: string;
  theme: 'light' | 'dark';
  notificationsEnabled: boolean;
  isPremium: boolean;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Credit Types
export interface CreditBalance {
  userId: string;
  balance: number;
  lifetimeEarned: number;
  lifetimeSpent: number;
  updatedAt: string;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  type: 'purchase' | 'spent' | 'refund' | 'bonus' | 'expired';
  amount: number;
  balanceAfter: number;
  description: string | null;
  readingId?: string;
  purchaseId?: string;
  createdAt: string;
}

// Purchase Types
export interface Purchase {
  id: string;
  userId: string;
  packageId: string;
  creditsAmount: number;
  priceUsd: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentProvider: 'apple_iap' | 'google_play' | 'stripe';
  transactionId: string | null;
  createdAt: string;
  completedAt: string | null;
}

// Reading Types
export type ReadingType = 'tarot' | 'astrology' | 'dream' | 'numerology';
export type ReadingStatus = 'processing' | 'completed' | 'failed';

export interface Reading {
  id: string;
  userId: string;
  type: ReadingType;
  status: ReadingStatus;
  question: string | null;
  inputData: Record<string, any>;
  aiResponse: Record<string, any> | null;
  aiModel: string | null;
  creditsSpent: number;
  isFavorite: boolean;
  isDeleted: boolean;
  userNotes: string | null;
  createdAt: string;
  completedAt: string | null;
}

// Tarot Types
export interface TarotCard {
  id: string;
  name: string;
  arcana: 'major' | 'minor';
  suit: 'cups' | 'wands' | 'swords' | 'pentacles' | null;
  number: number | null;
  keywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  imageUrl: string;
  symbolism: Record<string, any>;
}

export interface CardOfTheDay {
  date: string;
  card: TarotCard;
  message: string;
  reflection: string;
}

// Credit Package Types
export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  bonusCredits?: number;
  priceUsd: number;
  badge?: string;
  savings?: string;
  appleProductId: string;
  googleProductId: string;
}
