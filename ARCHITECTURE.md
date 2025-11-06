# Tarot Divination App - Technical Architecture

## Executive Summary

A premium, cross-platform mobile divination app built with **React Native (Expo)** featuring a freemium monetization model. Users can access basic content for free, while premium AI-powered personalized readings require purchased credits.

---

## 1. Frontend Architecture (React Native + Expo)

### 1.1 Technology Stack

#### Core Framework
- **React Native** (via Expo SDK 50+)
- **Expo Router** (File-based routing - modern, recommended over React Navigation for new projects)
- **TypeScript** (Strict mode enabled for type safety)

#### State Management
**Recommendation: Zustand + React Query**

**Why this combination?**
- **Zustand** for client-side state (lightweight, 1KB, less boilerplate than Redux)
  - User authentication state
  - UI state (theme, modals, navigation)
  - Credit balance (local cache)

- **React Query (TanStack Query)** for server state
  - Automatic caching & revalidation
  - Optimistic updates for credit purchases
  - Background data synchronization
  - Perfect for our API-heavy credit system

**Alternative:** Redux Toolkit (if team prefers Redux patterns, but overkill for this use case)

#### Key Libraries

```json
{
  "dependencies": {
    "expo": "~50.0.0",
    "expo-router": "^3.0.0",
    "zustand": "^4.5.0",
    "@tanstack/react-query": "^5.17.0",
    "react-native-reanimated": "~3.6.0",
    "axios": "^1.6.0",
    "@expo/vector-icons": "^14.0.0",
    "expo-secure-store": "~12.8.0",
    "expo-local-authentication": "~13.8.0",
    "react-native-gesture-handler": "~2.14.0",
    "expo-haptics": "~12.8.0",
    "lottie-react-native": "^6.5.0"
  }
}
```

### 1.2 Project Structure

```
/app
├── (auth)                    # Auth-protected routes
│   ├── _layout.tsx
│   ├── (tabs)               # Main app tabs
│   │   ├── _layout.tsx
│   │   ├── home.tsx         # Daily free content
│   │   ├── readings.tsx     # AI readings (requires credits)
│   │   ├── history.tsx      # Past readings
│   │   └── profile.tsx      # User profile & credits
├── login.tsx
├── signup.tsx
├── _layout.tsx              # Root layout
└── index.tsx                # Entry point

/src
├── components/
│   ├── cards/               # Tarot card components
│   ├── readings/            # Reading UI components
│   ├── purchases/           # Credit purchase flows
│   └── common/              # Shared UI components
│
├── stores/
│   ├── authStore.ts         # Zustand: Auth state
│   ├── creditsStore.ts      # Zustand: Credit balance cache
│   └── uiStore.ts           # Zustand: UI preferences
│
├── services/
│   ├── api/
│   │   ├── client.ts        # Axios instance with interceptors
│   │   ├── auth.ts          # Auth API calls
│   │   ├── readings.ts      # Readings API
│   │   ├── credits.ts       # Credit management
│   │   └── purchases.ts     # In-app purchases
│   │
│   └── queries/             # React Query hooks
│       ├── useUser.ts
│       ├── useCredits.ts
│       ├── useReadings.ts
│       └── usePurchases.ts
│
├── types/
│   ├── models.ts            # Data model types
│   └── api.ts               # API request/response types
│
├── utils/
│   ├── storage.ts           # SecureStore wrapper
│   ├── analytics.ts         # Event tracking
│   └── constants.ts         # App constants
│
└── assets/
    ├── tarot-cards/         # Card images
    ├── animations/          # Lottie files
    └── fonts/
```

### 1.3 State Management Architecture

#### Zustand Stores

**authStore.ts**
```typescript
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}
```

**creditsStore.ts**
```typescript
interface CreditsState {
  balance: number;
  lastUpdated: Date | null;

  updateBalance: (newBalance: number) => void;
  decrementCredits: (amount: number) => void;
  invalidateBalance: () => void;
}
```

#### React Query Configuration

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,        // 5 minutes
      cacheTime: 1000 * 60 * 30,       // 30 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});
```

---

## 2. Backend Architecture

### 2.1 Technology Stack Recommendation

**Option A: Node.js + Express + PostgreSQL (Recommended)**
- Fast development
- TypeScript support
- Rich ecosystem
- Easy integration with OpenAI/Anthropic APIs

**Option B: Python + FastAPI + PostgreSQL**
- Better for complex AI logic
- Excellent async support
- Strong typing with Pydantic

**Infrastructure:**
- **Database:** PostgreSQL (Supabase or AWS RDS)
- **Hosting:** Railway, Render, or AWS Lambda (serverless)
- **File Storage:** AWS S3 (for user-uploaded images in dream interpretation)
- **Cache:** Redis (for rate limiting & session management)

### 2.2 API Endpoints

#### Base URL
```
Production:  https://api.taroot.app/v1
Development: http://localhost:3000/v1
```

#### Authentication Endpoints

```
POST   /auth/register
POST   /auth/login
POST   /auth/logout
POST   /auth/refresh
POST   /auth/forgot-password
POST   /auth/reset-password
```

#### User Management

```
GET    /users/me              # Get current user profile
PATCH  /users/me              # Update profile
DELETE /users/me              # Delete account
GET    /users/me/credits      # Get current credit balance
```

#### Free Content (No Auth Required)

```
GET    /content/daily-horoscope/:sign
GET    /content/card-of-the-day
GET    /content/tarot-cards              # List all cards with basic meanings
GET    /content/tarot-cards/:id          # Single card details
```

#### Premium AI Readings (Requires Credits)

```
POST   /readings/tarot                   # Generate AI Tarot reading
  Body: {
    question: string,
    spread: "single" | "three-card" | "celtic-cross",
    selectedCards?: string[]  // If user manually picks
  }
  Response: {
    readingId: string,
    credits_spent: number,
    credits_remaining: number,
    reading: { /* AI response */ }
  }

POST   /readings/astrology               # AI Astrology reading
  Body: {
    birthDate: string,
    birthTime: string,
    birthPlace: string,
    question: string
  }

POST   /readings/dream                   # AI Dream interpretation
  Body: {
    dreamText: string,
    emotions?: string[],
    symbols?: string[]
  }

GET    /readings                         # Get user's reading history
GET    /readings/:id                     # Get specific reading
DELETE /readings/:id                     # Delete a reading
```

#### Credit Management

```
GET    /credits/balance                  # Current balance
GET    /credits/history                  # Transaction history
GET    /credits/packages                 # Available credit packages

POST   /credits/purchase                 # Initiate credit purchase
  Body: {
    packageId: string,
    paymentMethod: "apple_pay" | "google_pay" | "card"
  }

POST   /credits/purchase/verify          # Verify in-app purchase
  Body: {
    platform: "ios" | "android",
    receipt: string,
    transactionId: string
  }
```

#### Admin Endpoints (Future)

```
GET    /admin/users
GET    /admin/analytics
POST   /admin/credits/grant              # Grant credits to user
GET    /admin/readings/flagged           # Moderation queue
```

### 2.3 API Security

#### Authentication Flow
1. **JWT-based authentication** with short-lived access tokens (15 min)
2. **Refresh tokens** stored in HTTP-only cookies (7 days)
3. **Token rotation** on refresh

#### Rate Limiting
```typescript
// Per endpoint limits
{
  "/readings/*": {
    windowMs: 60000,        // 1 minute
    max: 5,                 // 5 AI readings per minute max
  },
  "/auth/login": {
    windowMs: 900000,       // 15 minutes
    max: 5,                 // 5 login attempts
  },
  "/credits/purchase": {
    windowMs: 3600000,      // 1 hour
    max: 10,                // 10 purchase attempts
  }
}
```

#### Middleware Stack
1. **Helmet.js** - Security headers
2. **CORS** - Whitelist mobile app origins
3. **Rate limiter** - Redis-backed
4. **JWT validator** - Verify + decode tokens
5. **Credit checker** - Verify sufficient balance for readings
6. **Request validator** - Zod/Joi schema validation

---

## 3. Data Models

### 3.1 Database Schema (PostgreSQL)

#### User Model
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,

  -- Profile
  full_name VARCHAR(255),
  date_of_birth DATE,
  zodiac_sign VARCHAR(20),
  avatar_url TEXT,

  -- Preferences
  preferred_language VARCHAR(10) DEFAULT 'en',
  theme VARCHAR(20) DEFAULT 'dark',
  notifications_enabled BOOLEAN DEFAULT true,

  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login_at TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  is_premium BOOLEAN DEFAULT false,  -- Future subscription tier

  -- Indexes
  CONSTRAINT email_lowercase CHECK (email = LOWER(email))
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
```

#### Credit Balance Model
```sql
CREATE TABLE credit_balances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  balance INTEGER DEFAULT 0 CHECK (balance >= 0),
  lifetime_earned INTEGER DEFAULT 0,
  lifetime_spent INTEGER DEFAULT 0,

  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),

  UNIQUE(user_id)
);

CREATE INDEX idx_credit_balances_user_id ON credit_balances(user_id);
```

#### Credit Transactions Model
```sql
CREATE TYPE transaction_type AS ENUM ('purchase', 'spent', 'refund', 'bonus', 'expired');

CREATE TABLE credit_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  type transaction_type NOT NULL,
  amount INTEGER NOT NULL,  -- Positive for additions, negative for spending
  balance_after INTEGER NOT NULL,

  -- Purchase metadata
  purchase_id UUID REFERENCES purchases(id),

  -- Spending metadata
  reading_id UUID REFERENCES readings(id),

  description TEXT,
  metadata JSONB,

  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_credit_transactions_user_id ON credit_transactions(user_id);
CREATE INDEX idx_credit_transactions_created_at ON credit_transactions(created_at DESC);
```

#### Purchase Model
```sql
CREATE TYPE purchase_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
CREATE TYPE payment_provider AS ENUM ('apple_iap', 'google_play', 'stripe');

CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  package_id VARCHAR(100) NOT NULL,  -- e.g., "credits_100", "credits_500"
  credits_amount INTEGER NOT NULL,
  price_usd DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',

  status purchase_status DEFAULT 'pending',
  payment_provider payment_provider NOT NULL,

  -- Provider-specific fields
  transaction_id VARCHAR(255) UNIQUE,
  receipt_data TEXT,

  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  refunded_at TIMESTAMP,

  metadata JSONB
);

CREATE INDEX idx_purchases_user_id ON purchases(user_id);
CREATE INDEX idx_purchases_transaction_id ON purchases(transaction_id);
CREATE INDEX idx_purchases_status ON purchases(status);
```

#### Reading History Model
```sql
CREATE TYPE reading_type AS ENUM ('tarot', 'astrology', 'dream', 'numerology');
CREATE TYPE reading_status AS ENUM ('processing', 'completed', 'failed');

CREATE TABLE readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  type reading_type NOT NULL,
  status reading_status DEFAULT 'processing',

  -- Input
  question TEXT,
  input_data JSONB NOT NULL,  -- Flexible: cards, birth data, dream text, etc.

  -- AI Response
  ai_response JSONB,  -- Structured AI reading
  ai_model VARCHAR(50),  -- e.g., "gpt-4", "claude-3-opus"
  tokens_used INTEGER,

  -- Cost
  credits_spent INTEGER NOT NULL,

  -- User actions
  is_favorite BOOLEAN DEFAULT false,
  is_deleted BOOLEAN DEFAULT false,
  user_notes TEXT,

  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,

  -- Search optimization
  search_vector tsvector
);

CREATE INDEX idx_readings_user_id ON readings(user_id);
CREATE INDEX idx_readings_type ON readings(type);
CREATE INDEX idx_readings_created_at ON readings(created_at DESC);
CREATE INDEX idx_readings_search ON readings USING gin(search_vector);
```

#### Tarot Cards (Static Reference Data)
```sql
CREATE TABLE tarot_cards (
  id VARCHAR(50) PRIMARY KEY,  -- e.g., "major_0_fool"
  name VARCHAR(100) NOT NULL,
  arcana VARCHAR(20) NOT NULL,  -- 'major' or 'minor'
  suit VARCHAR(20),  -- 'cups', 'wands', 'swords', 'pentacles', null for major
  number INTEGER,

  -- Basic free content
  keywords TEXT[],
  upright_meaning TEXT,
  reversed_meaning TEXT,

  -- Imagery
  image_url TEXT,
  symbolism JSONB,

  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3.2 TypeScript Interfaces (Frontend)

```typescript
// src/types/models.ts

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

export interface Reading {
  id: string;
  userId: string;
  type: 'tarot' | 'astrology' | 'dream' | 'numerology';
  status: 'processing' | 'completed' | 'failed';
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

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  priceUsd: number;
  bonusCredits?: number;
  badge?: string;  // "Most Popular", "Best Value"
  appleProductId: string;
  googleProductId: string;
}
```

---

## 4. Monetization & Payment Flow

### 4.1 Credit Packages

```typescript
const CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 10,
    priceUsd: 4.99,
    appleProductId: 'com.taroot.credits.10',
    googleProductId: 'com.taroot.credits.10',
  },
  {
    id: 'popular',
    name: 'Popular',
    credits: 50,
    priceUsd: 19.99,
    bonusCredits: 5,
    badge: 'Most Popular',
    appleProductId: 'com.taroot.credits.50',
    googleProductId: 'com.taroot.credits.50',
  },
  {
    id: 'premium',
    name: 'Premium',
    credits: 150,
    priceUsd: 49.99,
    bonusCredits: 30,
    badge: 'Best Value',
    appleProductId: 'com.taroot.credits.150',
    googleProductId: 'com.taroot.credits.150',
  },
];
```

### 4.2 Credit Costs

```typescript
const READING_COSTS = {
  tarot: {
    single: 1,        // 1 card reading
    threeCard: 3,     // Past/Present/Future
    celticCross: 10,  // Full 10-card spread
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
};
```

### 4.3 Payment Integration

**Expo In-App Purchases:**
```bash
npx expo install expo-in-app-purchases
```

```typescript
// src/services/purchases.ts
import * as InAppPurchases from 'expo-in-app-purchases';

export async function initializePurchases() {
  await InAppPurchases.connectAsync();

  // Get available products
  const { results } = await InAppPurchases.getProductsAsync([
    'com.taroot.credits.10',
    'com.taroot.credits.50',
    'com.taroot.credits.150',
  ]);

  return results;
}

export async function purchaseCredits(productId: string) {
  // 1. Initiate purchase
  await InAppPurchases.purchaseItemAsync(productId);

  // 2. Listen for purchase completion
  InAppPurchases.setPurchaseListener(({ responseCode, results }) => {
    if (responseCode === InAppPurchases.IAPResponseCode.OK) {
      results.forEach(async (purchase) => {
        // 3. Verify with backend
        await verifyPurchase(purchase);
      });
    }
  });
}

async function verifyPurchase(purchase: InAppPurchases.InAppPurchase) {
  const response = await api.post('/credits/purchase/verify', {
    platform: Platform.OS,
    receipt: purchase.transactionReceipt,
    transactionId: purchase.transactionIdentifier,
  });

  // 4. Update local credit balance
  creditsStore.getState().updateBalance(response.data.newBalance);
}
```

---

## 5. AI Integration Architecture

### 5.1 LLM Provider Strategy

**Recommendation: Multi-provider with fallback**

```typescript
// Backend: src/services/ai/provider.ts

interface AIProvider {
  generateReading(prompt: string, context: any): Promise<string>;
  estimateCost(tokens: number): number;
}

class OpenAIProvider implements AIProvider {
  async generateReading(prompt: string, context: any) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: TAROT_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 1000,
    });
    return response.choices[0].message.content;
  }
}

class AnthropicProvider implements AIProvider {
  async generateReading(prompt: string, context: any) {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
      system: TAROT_SYSTEM_PROMPT,
    });
    return response.content[0].text;
  }
}

// Fallback logic
export async function generateAIReading(
  type: 'tarot' | 'astrology' | 'dream',
  input: any
): Promise<AIReading> {
  const providers = [
    new AnthropicProvider(),  // Primary
    new OpenAIProvider(),     // Fallback
  ];

  for (const provider of providers) {
    try {
      const result = await provider.generateReading(
        buildPrompt(type, input),
        input
      );
      return { content: result, provider: provider.constructor.name };
    } catch (error) {
      console.error(`${provider.constructor.name} failed:`, error);
      continue;
    }
  }

  throw new Error('All AI providers failed');
}
```

### 5.2 Prompt Engineering

```typescript
const TAROT_SYSTEM_PROMPT = `
You are an experienced tarot reader with deep knowledge of symbolism,
archetypes, and intuitive interpretation. Your readings are:

- Personalized and specific to the user's question
- Rich in symbolic meaning and psychological insight
- Encouraging and empowering, never fear-based
- Respectful of free will and personal agency

Structure your response as JSON:
{
  "overview": "2-3 sentence summary",
  "cardInterpretations": [
    {
      "position": "Past/Present/Future",
      "card": "Card Name",
      "interpretation": "Detailed meaning in context",
      "advice": "Actionable guidance"
    }
  ],
  "synthesis": "How the cards work together",
  "actionSteps": ["3-5 specific steps the user can take"]
}
`;
```

---

## 6. Security Considerations

### 6.1 Frontend Security

1. **Secure Token Storage**
   ```typescript
   import * as SecureStore from 'expo-secure-store';

   export async function saveTokens(access: string, refresh: string) {
     await SecureStore.setItemAsync('accessToken', access);
     await SecureStore.setItemAsync('refreshToken', refresh);
   }
   ```

2. **Biometric Authentication** (Optional premium feature)
   ```typescript
   import * as LocalAuthentication from 'expo-local-authentication';

   const { success } = await LocalAuthentication.authenticateAsync({
     promptMessage: 'Unlock your readings',
     fallbackLabel: 'Use passcode',
   });
   ```

3. **SSL Pinning** (Prevent MITM attacks)
   ```typescript
   // Use expo-network-security for certificate pinning
   ```

### 6.2 Backend Security

1. **Input Validation**
   ```typescript
   const readingSchema = z.object({
     question: z.string().min(10).max(500),
     spread: z.enum(['single', 'three-card', 'celtic-cross']),
   });
   ```

2. **SQL Injection Prevention**
   - Use parameterized queries (Prisma/TypeORM)
   - Never concatenate user input

3. **Rate Limiting by IP + User ID**
   ```typescript
   const limiter = rateLimit({
     store: new RedisStore({ client: redis }),
     keyGenerator: (req) => `${req.ip}:${req.user?.id}`,
   });
   ```

4. **Credit Balance Validation**
   ```typescript
   async function deductCredits(userId: string, amount: number) {
     // Atomic transaction with row-level locking
     const result = await db.query(
       `UPDATE credit_balances
        SET balance = balance - $1
        WHERE user_id = $2 AND balance >= $1
        RETURNING balance`,
       [amount, userId]
     );

     if (result.rowCount === 0) {
       throw new InsufficientCreditsError();
     }
   }
   ```

---

## 7. Analytics & Monitoring

### 7.1 Key Metrics to Track

```typescript
// Event tracking
enum AnalyticsEvent {
  // Acquisition
  APP_INSTALLED = 'app_installed',
  REGISTRATION_COMPLETED = 'registration_completed',

  // Engagement
  DAILY_CONTENT_VIEWED = 'daily_content_viewed',
  AI_READING_STARTED = 'ai_reading_started',
  AI_READING_COMPLETED = 'ai_reading_completed',

  // Monetization
  CREDIT_PURCHASE_INITIATED = 'credit_purchase_initiated',
  CREDIT_PURCHASE_COMPLETED = 'credit_purchase_completed',
  CREDIT_PURCHASE_FAILED = 'credit_purchase_failed',

  // Retention
  READING_FAVORITED = 'reading_favorited',
  READING_SHARED = 'reading_shared',
}
```

### 7.2 Recommended Tools

- **Frontend:** PostHog or Mixpanel (user behavior)
- **Backend:** Sentry (error tracking)
- **Infrastructure:** Grafana + Prometheus (server metrics)
- **Revenue:** RevenueCat (subscription analytics)

---

## 8. Development Roadmap

### Phase 1: MVP (Weeks 1-4)
- [ ] Expo project setup with TypeScript
- [ ] Authentication flow (email/password)
- [ ] Basic UI with one free content type (Daily Horoscope)
- [ ] Backend API with PostgreSQL
- [ ] Single AI reading type (Tarot - 1 card)
- [ ] Credit purchase flow (test environment)

### Phase 2: Core Features (Weeks 5-8)
- [ ] All three divination types (Tarot, Astrology, Dreams)
- [ ] Reading history and favorites
- [ ] Multiple tarot spreads
- [ ] Production payment setup (App Store + Play Store)
- [ ] Push notifications (daily reminders)

### Phase 3: Enhancement (Weeks 9-12)
- [ ] Social features (share readings)
- [ ] Advanced personalization (saved birth charts)
- [ ] Offline mode for free content
- [ ] Premium themes and card decks
- [ ] Referral program (earn credits)

### Phase 4: Growth (Months 4-6)
- [ ] Subscription tier (unlimited readings)
- [ ] AI chat mode (conversational readings)
- [ ] Community features (forums, groups)
- [ ] Multi-language support
- [ ] Widget for home screen (daily card)

---

## 9. Cost Estimates

### 9.1 Per-Reading AI Costs

| Model | Cost per Reading | Profit Margin (1 credit = $0.50) |
|-------|------------------|----------------------------------|
| GPT-4 Turbo | $0.03 | 94% |
| Claude 3.5 Sonnet | $0.015 | 97% |
| GPT-3.5 Turbo | $0.005 | 99% |

**Recommendation:** Use Claude 3.5 Sonnet for best balance of quality and cost.

### 9.2 Infrastructure Costs (Monthly)

- **Hosting:** $25-50 (Railway/Render for API)
- **Database:** $15-25 (Supabase Pro or RDS)
- **Redis Cache:** $10 (Upstash or Redis Cloud)
- **Storage:** $5 (AWS S3 for images)
- **CDN:** $10 (Cloudflare or CloudFront)
- **Monitoring:** $0 (Free tiers for Sentry/PostHog)

**Total:** ~$65-100/month for 1,000-5,000 active users

---

## 10. Success Criteria

### 10.1 Technical KPIs
- API response time < 500ms (excluding AI generation)
- AI reading generation < 10 seconds
- App crash rate < 1%
- 99.5% uptime

### 10.2 Business KPIs
- Free-to-paid conversion rate: 5-10%
- Average credits purchased per paying user: 50+
- Monthly active users retention: 40%+ (30 days)
- Daily active users: 20%+ of monthly

---

## Next Steps

1. **Review & Approve Architecture** - Gather team feedback
2. **Set Up Development Environment** - Initialize Expo project
3. **Design UI/UX Mockups** - Create Figma designs
4. **Backend API Development** - Set up Node.js + PostgreSQL
5. **Frontend Development** - Build React Native app
6. **AI Prompt Engineering** - Refine LLM prompts for quality
7. **Testing** - QA, payment testing (sandbox)
8. **App Store Submission** - Prepare assets and metadata

---

**Questions or Adjustments Needed?**

This architecture is designed to be scalable, secure, and cost-effective. Let me know if you'd like me to dive deeper into any specific area or adjust technology choices!
