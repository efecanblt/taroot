// API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__
    ? 'http://localhost:3000/v1'
    : 'https://api.taroot.app/v1',
  TIMEOUT: 30000,
};

// Credit Costs
export const READING_COSTS = {
  tarot: {
    single: 1,
    threeCard: 3,
    celticCross: 10,
  },
  astrology: {
    daily: 2,
    compatibility: 5,
    birthChart: 10,
  },
  dream: {
    basic: 2,
    detailed: 5,
  },
} as const;

// Credit Packages
export const CREDIT_PACKAGES = [
  {
    id: 'starter',
    name: 'Starter Pack',
    credits: 10,
    bonusCredits: 0,
    priceUsd: 4.99,
    appleProductId: 'com.taroot.credits.10',
    googleProductId: 'com.taroot.credits.10',
  },
  {
    id: 'popular',
    name: 'Popular Pack',
    credits: 50,
    bonusCredits: 5,
    priceUsd: 19.99,
    badge: 'Most Popular',
    savings: '20% more credits',
    appleProductId: 'com.taroot.credits.50',
    googleProductId: 'com.taroot.credits.50',
  },
  {
    id: 'premium',
    name: 'Premium Pack',
    credits: 150,
    bonusCredits: 30,
    priceUsd: 49.99,
    badge: 'Best Value',
    savings: '40% more credits',
    appleProductId: 'com.taroot.credits.150',
    googleProductId: 'com.taroot.credits.150',
  },
] as const;

// App Constants
export const APP_CONSTANTS = {
  WELCOME_CREDITS: 5,
  MIN_QUESTION_LENGTH: 10,
  MAX_QUESTION_LENGTH: 500,
} as const;
