# Taroot - Premium Divination App

A premium, cross-platform mobile divination app built with **React Native (Expo)** featuring AI-powered personalized readings.

## Features

- 🔐 **Authentication** - Secure login/register with JWT tokens
- 💎 **Credit System** - Purchase credits to unlock premium AI readings
- 🎴 **Free Content** - Daily horoscope, card of the day
- 🤖 **AI Readings** - Personalized tarot, dream interpretation, and astrology
- 📚 **Reading History** - Save and revisit your insights
- 👤 **User Profile** - Manage preferences and settings

## Tech Stack

### Frontend (React Native + Expo)
- **React Native** via Expo SDK 50
- **Expo Router** - File-based routing
- **TypeScript** - Strict mode enabled
- **Zustand** - Lightweight state management (auth, credits, UI)
- **React Query** - Server state management and caching
- **Axios** - HTTP client with interceptors

### State Management Architecture
- **Zustand** for client state:
  - Authentication (user, tokens)
  - Credit balance (local cache)
  - UI state (loading, toasts)

- **React Query** for server state:
  - Automatic caching & revalidation
  - Optimistic updates
  - Background synchronization

### Backend (To Be Implemented)
- **Node.js + Express** (recommended) or **Python + FastAPI**
- **PostgreSQL** - Database
- **Redis** - Caching & rate limiting
- **OpenAI/Anthropic** - AI reading generation

## Project Structure

```
taroot/
├── app/                          # Expo Router app directory
│   ├── (tabs)/                   # Tab navigation group
│   │   ├── _layout.tsx          # Tab navigator
│   │   ├── index.tsx            # Home screen
│   │   ├── credits.tsx          # Credits & purchases
│   │   ├── history.tsx          # Reading history
│   │   └── profile.tsx          # User profile
│   ├── _layout.tsx              # Root layout
│   ├── index.tsx                # Entry point
│   ├── login.tsx                # Login screen
│   └── register.tsx             # Register screen
│
├── src/
│   ├── components/
│   │   └── common/              # Shared components
│   │       ├── Button.tsx
│   │       └── Input.tsx
│   │
│   ├── stores/                  # Zustand stores
│   │   ├── authStore.ts         # Auth state
│   │   ├── creditsStore.ts      # Credit balance
│   │   └── uiStore.ts           # UI state
│   │
│   ├── services/
│   │   ├── api/                 # API client & endpoints
│   │   │   ├── client.ts        # Axios instance
│   │   │   ├── auth.ts          # Auth API
│   │   │   ├── content.ts       # Free content API
│   │   │   └── credits.ts       # Credits API
│   │   │
│   │   └── queries/             # React Query hooks
│   │       ├── queryClient.ts
│   │       ├── useAuth.ts
│   │       ├── useContent.ts
│   │       └── useCredits.ts
│   │
│   ├── types/
│   │   ├── models.ts            # Data models
│   │   └── api.ts               # API types
│   │
│   └── utils/
│       ├── constants.ts         # App constants
│       ├── theme.ts             # Design tokens
│       └── storage.ts           # Secure storage
│
├── ARCHITECTURE.md              # Full architecture docs
├── API_EXAMPLES.md              # API reference
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Studio (for emulators)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taroot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   Or run on specific platforms:
   ```bash
   npm run ios      # iOS Simulator
   npm run android  # Android Emulator
   npm run web      # Web browser
   ```

### Development

- **TypeScript checking**: `npm run type-check`
- **Linting**: `npm run lint`

## Configuration

### API Endpoint

Update the API base URL in `src/utils/constants.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__
    ? 'http://localhost:3000/v1'      // Development
    : 'https://api.taroot.app/v1',    // Production
  TIMEOUT: 30000,
};
```

### Environment Variables

Create a `.env` file (not included in repo):

```env
API_BASE_URL=https://api.taroot.app/v1
```

## State Management

### Zustand Stores

**Auth Store** (`stores/authStore.ts`)
```typescript
const user = useAuthStore((state) => state.user);
const login = useAuthStore((state) => state.setAuth);
const logout = useAuthStore((state) => state.logout);
```

**Credits Store** (`stores/creditsStore.ts`)
```typescript
const balance = useCreditsStore((state) => state.balance);
const updateBalance = useCreditsStore((state) => state.updateBalance);
```

### React Query Hooks

**Authentication**
```typescript
const login = useLogin();
const register = useRegister();
const logout = useLogout();

// Usage
await login.mutateAsync({ email, password });
```

**Content**
```typescript
const { data, isLoading } = useCardOfTheDay();
const { data } = useDailyHoroscope('taurus');
```

**Credits**
```typescript
const { data } = useCreditBalance();
const { data } = useCreditHistory(20, 0);
```

## Screens Overview

### Authentication Flow
- **Login** (`/login`) - Email/password authentication
- **Register** (`/register`) - New user registration with welcome credits

### Main App (Tabs)
- **Home** (`/(tabs)/`) - Card of the Day, AI reading CTAs, quick stats
- **Credits** (`/(tabs)/credits`) - Balance, purchase packages, transaction history
- **History** (`/(tabs)/history`) - Past readings with filters
- **Profile** (`/(tabs)/profile`) - User settings, preferences, logout

## Monetization

### Credit System

**Credit Packages** (defined in `constants.ts`):
- **Starter**: 10 credits - $4.99
- **Popular**: 50 + 5 bonus - $19.99 (Most Popular)
- **Premium**: 150 + 30 bonus - $49.99 (Best Value)

**Reading Costs**:
- Tarot (single card): 1 credit
- Tarot (three-card): 3 credits
- Tarot (Celtic Cross): 10 credits
- Dream interpretation: 2-5 credits
- Astrology reading: 2-10 credits

### Welcome Bonus
New users receive **5 free credits** upon registration.

## Design System

The app uses a custom dark theme defined in `utils/theme.ts`:

**Brand Colors**:
- Primary: Purple (#9B59B6) - Mystical
- Secondary: Gold (#F39C12) - Divine
- Accent: Blue (#3498DB) - Cosmic

**Spacing**: 4, 8, 16, 24, 32, 48px
**Border Radius**: 8, 12, 16, 24px
**Typography**: xs (12), sm (14), md (16), lg (18), xl (24), xxl (32), xxxl (40)

## Backend Integration

### Required API Endpoints

See `API_EXAMPLES.md` for full request/response examples.

**Auth**:
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`

**Free Content**:
- `GET /content/card-of-the-day`
- `GET /content/daily-horoscope/:sign`
- `GET /content/tarot-cards`

**Premium Readings**:
- `POST /readings/tarot`
- `POST /readings/dream`
- `POST /readings/astrology`
- `GET /readings` (history)

**Credits**:
- `GET /credits/balance`
- `GET /credits/history`
- `GET /credits/packages`
- `POST /credits/purchase`
- `POST /credits/purchase/verify`

## Security

- **Secure Storage**: Tokens stored using `expo-secure-store`
- **JWT Authentication**: Short-lived access tokens (15 min) + refresh tokens
- **Token Refresh**: Automatic refresh on 401 errors
- **Rate Limiting**: Client-side request throttling
- **Input Validation**: Form validation on all inputs

## Next Steps (Phase 1 MVP Checklist)

- [x] Project setup with TypeScript
- [x] Authentication screens (login/register)
- [x] Zustand stores (auth, credits, UI)
- [x] React Query setup
- [x] Tab navigation
- [x] Home screen with Card of the Day
- [x] Credits screen with packages
- [x] History screen (placeholder)
- [x] Profile screen
- [ ] **Backend API implementation**
- [ ] Connect to real API endpoints
- [ ] Implement credit purchase flow (in-app purchases)
- [ ] Build AI Tarot reading screen
- [ ] Build AI Dream interpretation screen
- [ ] Add loading states and error handling
- [ ] Implement reading history functionality
- [ ] Add push notifications
- [ ] Testing and QA

## Contributing

1. Create a feature branch
2. Make your changes
3. Run type checking: `npm run type-check`
4. Test on iOS and Android
5. Submit a pull request

## License

Proprietary - All rights reserved

---

**Built with** ❤️ **using React Native & Expo**
