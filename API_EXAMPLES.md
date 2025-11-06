# API Request/Response Examples

This document provides detailed examples of API interactions for the Tarot Divination App.

---

## 1. Authentication Flow

### 1.1 User Registration

**Request:**
```http
POST /v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "fullName": "Jane Doe",
  "dateOfBirth": "1990-05-15"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "fullName": "Jane Doe",
      "zodiacSign": "taurus",
      "isPremium": false,
      "createdAt": "2024-03-20T10:30:00Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": 900
    },
    "credits": {
      "balance": 5,
      "message": "Welcome bonus: 5 free credits!"
    }
  }
}
```

### 1.2 User Login

**Request:**
```http
POST /v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "fullName": "Jane Doe",
      "zodiacSign": "taurus",
      "avatarUrl": "https://cdn.taroot.app/avatars/550e8400.jpg",
      "lastLoginAt": "2024-03-19T15:22:00Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": 900
    },
    "credits": {
      "balance": 23
    }
  }
}
```

### 1.3 Token Refresh

**Request:**
```http
POST /v1/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```

---

## 2. Free Content Endpoints

### 2.1 Daily Horoscope

**Request:**
```http
GET /v1/content/daily-horoscope/taurus
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "sign": "taurus",
    "date": "2024-03-20",
    "horoscope": {
      "overview": "Today brings opportunities for financial growth and creative expression. Trust your instincts when making important decisions.",
      "love": "Single Taureans may encounter someone intriguing. Coupled bulls should plan quality time together.",
      "career": "Your hard work is being noticed. A project you've been developing may receive positive feedback.",
      "health": "Energy levels are high. Perfect day for outdoor activities.",
      "luckyNumbers": [7, 14, 23, 31, 42],
      "luckyColor": "emerald green"
    },
    "aiUpgrade": {
      "available": true,
      "cost": 2,
      "description": "Get a personalized AI horoscope based on your exact birth chart and current questions."
    }
  }
}
```

### 2.2 Card of the Day

**Request:**
```http
GET /v1/content/card-of-the-day
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "date": "2024-03-20",
    "card": {
      "id": "major_0_fool",
      "name": "The Fool",
      "arcana": "major",
      "number": 0,
      "imageUrl": "https://cdn.taroot.app/cards/major_0_fool.jpg",
      "keywords": ["new beginnings", "spontaneity", "faith", "innocence"],
      "message": "Embrace new opportunities with an open heart. Today is perfect for taking a leap of faith.",
      "reflection": "What new adventure is calling to you? Where in your life do you need more spontaneity?"
    },
    "aiUpgrade": {
      "available": true,
      "cost": 1,
      "description": "Ask a specific question and receive a personalized AI interpretation of this card."
    }
  }
}
```

### 2.3 Tarot Card Library

**Request:**
```http
GET /v1/content/tarot-cards?arcana=major&limit=5
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "cards": [
      {
        "id": "major_0_fool",
        "name": "The Fool",
        "arcana": "major",
        "number": 0,
        "imageUrl": "https://cdn.taroot.app/cards/major_0_fool.jpg",
        "keywords": ["new beginnings", "spontaneity", "faith"],
        "uprightMeaning": "The Fool represents new beginnings, having faith in the future...",
        "reversedMeaning": "Recklessness, taking foolish risks, lack of direction..."
      }
      // ... 4 more cards
    ],
    "pagination": {
      "total": 22,
      "page": 1,
      "limit": 5,
      "hasMore": true
    }
  }
}
```

---

## 3. Premium AI Reading Endpoints

### 3.1 AI Tarot Reading (Single Card)

**Request:**
```http
POST /v1/readings/tarot
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "question": "What should I focus on in my career this month?",
  "spread": "single",
  "selectedCards": ["major_1_magician"]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reading": {
      "id": "reading_abc123",
      "type": "tarot",
      "status": "completed",
      "question": "What should I focus on in my career this month?",
      "spread": "single",
      "cards": [
        {
          "id": "major_1_magician",
          "name": "The Magician",
          "position": "present",
          "orientation": "upright",
          "imageUrl": "https://cdn.taroot.app/cards/major_1_magician.jpg"
        }
      ],
      "interpretation": {
        "overview": "The Magician appearing for your career question is a powerful sign of manifesting your goals through focused action and utilizing all your skills.",
        "cardMeanings": [
          {
            "card": "The Magician",
            "position": "present",
            "meaning": "You currently have all the tools and resources you need to succeed in your career. The Magician represents mastery, skill, and the ability to transform ideas into reality. This month, focus on leveraging your unique talents and taking decisive action on projects that excite you.",
            "advice": "Don't wait for perfect conditions. Start that project you've been planning. Your confidence and competence will attract the right opportunities."
          }
        ],
        "actionSteps": [
          "Inventory your skills and identify which ones are most valuable in your current career path",
          "Start one new project or initiative that showcases your capabilities",
          "Network with confidence - you have more to offer than you realize",
          "Practice clear communication about your goals with supervisors or clients"
        ],
        "affirmation": "I am skilled, capable, and ready to manifest my career goals."
      },
      "aiModel": "claude-3-5-sonnet",
      "createdAt": "2024-03-20T10:45:00Z"
    },
    "credits": {
      "spent": 1,
      "remaining": 22
    }
  }
}
```

### 3.2 AI Tarot Reading (Three-Card Spread)

**Request:**
```http
POST /v1/readings/tarot
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "question": "What do I need to know about my relationship?",
  "spread": "three-card"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reading": {
      "id": "reading_def456",
      "type": "tarot",
      "status": "completed",
      "question": "What do I need to know about my relationship?",
      "spread": "three-card",
      "cards": [
        {
          "id": "cups_2",
          "name": "Two of Cups",
          "position": "past",
          "orientation": "upright",
          "imageUrl": "https://cdn.taroot.app/cards/cups_2.jpg"
        },
        {
          "id": "swords_5",
          "name": "Five of Swords",
          "position": "present",
          "orientation": "upright",
          "imageUrl": "https://cdn.taroot.app/cards/swords_5.jpg"
        },
        {
          "id": "cups_10",
          "name": "Ten of Cups",
          "position": "future",
          "orientation": "upright",
          "imageUrl": "https://cdn.taroot.app/cards/cups_10.jpg"
        }
      ],
      "interpretation": {
        "overview": "Your relationship has a strong foundation but is currently facing challenges that require honest communication. The outcome is positive if you both commit to healing.",
        "cardMeanings": [
          {
            "card": "Two of Cups",
            "position": "past",
            "meaning": "Your relationship began with genuine connection and mutual attraction. There was (and still is) a beautiful foundation of love, respect, and emotional compatibility. This card reminds you of the authentic bond you share.",
            "advice": "Remember why you came together. That initial spark and understanding are still present beneath current difficulties."
          },
          {
            "card": "Five of Swords",
            "position": "present",
            "meaning": "Currently, there's conflict or tension where one or both partners feel they need to 'win' arguments. Pride might be getting in the way of resolution. Someone may feel defeated or disrespected.",
            "advice": "Shift from 'me vs. you' to 'us vs. the problem.' Ask yourself: Do I want to be right, or do I want to be connected? Choose connection."
          },
          {
            "card": "Ten of Cups",
            "position": "future",
            "meaning": "The potential outcome is beautiful - emotional fulfillment, harmony, and lasting happiness. This is the 'happily ever after' card, suggesting your relationship can reach its highest potential.",
            "advice": "This positive outcome requires both partners to work through current challenges with maturity and compassion. The destination is worth the journey."
          }
        ],
        "synthesis": "Your cards tell a story of love that's being tested. The strong foundation (Two of Cups) is real, but current conflict (Five of Swords) requires you both to lay down your weapons and choose vulnerability over victory. The Ten of Cups promises that this relationship can achieve profound fulfillment, but only if you both commit to honest, compassionate communication now.",
        "actionSteps": [
          "Schedule a calm conversation where both partners can express feelings without interruption",
          "Practice 'I feel' statements instead of accusations",
          "Remind each other of your shared goals and values",
          "Consider couples counseling to have a neutral third party facilitate healing",
          "Make small gestures of appreciation daily to rebuild positive momentum"
        ],
        "affirmation": "I choose love and understanding over being right."
      },
      "aiModel": "claude-3-5-sonnet",
      "createdAt": "2024-03-20T10:45:00Z"
    },
    "credits": {
      "spent": 3,
      "remaining": 19
    }
  }
}
```

### 3.3 AI Dream Interpretation

**Request:**
```http
POST /v1/readings/dream
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "dreamText": "I was flying over an ocean, but then I started falling. Just before hitting the water, I woke up.",
  "emotions": ["fear", "exhilaration", "anxiety"],
  "symbols": ["ocean", "flying", "falling"]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reading": {
      "id": "reading_ghi789",
      "type": "dream",
      "status": "completed",
      "inputData": {
        "dreamText": "I was flying over an ocean, but then I started falling...",
        "emotions": ["fear", "exhilaration", "anxiety"],
        "symbols": ["ocean", "flying", "falling"]
      },
      "interpretation": {
        "overview": "This dream reflects a current life situation where you're experiencing both freedom and fear, particularly around emotional or creative endeavors.",
        "symbolAnalysis": [
          {
            "symbol": "Flying",
            "meaning": "Flying often represents freedom, ambition, and rising above challenges. The exhilaration you felt suggests you're experiencing or desiring more autonomy in your life. This could relate to a new project, relationship, or personal growth journey."
          },
          {
            "symbol": "Ocean",
            "meaning": "The ocean represents emotions, the unconscious mind, and the unknown. Flying over it suggests you're currently navigating deep emotional territory while trying to maintain perspective and control."
          },
          {
            "symbol": "Falling",
            "meaning": "The fall indicates fear of failure or loss of control. The timing - just after experiencing freedom - suggests anxiety about whether you can sustain your current success or independence."
          }
        ],
        "psychologicalInsight": "Your dream is processing a tension between expansion and fear. You're in a phase of growth (flying) that requires you to trust yourself over uncertain emotional territory (ocean). The fall and waking before impact is actually positive - your psyche is preparing you for potential challenges without letting you experience the 'crash.' This is your mind's way of working through 'what if' scenarios.",
        "lifeSituations": [
          "Starting a new venture or project that excites but also intimidates you",
          "Experiencing newfound independence that feels both liberating and scary",
          "Navigating a relationship or emotional situation where you're trying to maintain composure",
          "Facing imposter syndrome despite outward success"
        ],
        "actionSteps": [
          "Journal about areas in your life where you feel both freedom and fear",
          "Practice grounding exercises when anxiety about 'falling' arises",
          "Acknowledge your accomplishments instead of focusing on potential failure",
          "Build safety nets - practical plans that reduce fear of the unknown",
          "Share your feelings with trusted friends or a therapist"
        ],
        "affirmation": "I trust my ability to navigate uncertainty. I am both free and safe."
      },
      "aiModel": "claude-3-5-sonnet",
      "createdAt": "2024-03-20T10:50:00Z"
    },
    "credits": {
      "spent": 2,
      "remaining": 17
    }
  }
}
```

### 3.4 AI Astrology Reading

**Request:**
```http
POST /v1/readings/astrology
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "birthDate": "1990-05-15",
  "birthTime": "14:30",
  "birthPlace": "New York, NY",
  "question": "What are my natural career strengths based on my chart?"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reading": {
      "id": "reading_jkl012",
      "type": "astrology",
      "status": "completed",
      "inputData": {
        "birthDate": "1990-05-15",
        "birthTime": "14:30",
        "birthPlace": "New York, NY",
        "question": "What are my natural career strengths based on my chart?"
      },
      "birthChart": {
        "sunSign": "Taurus",
        "moonSign": "Cancer",
        "risingSign": "Virgo",
        "houses": {
          "tenth": {
            "sign": "Gemini",
            "planets": ["Mercury"]
          },
          "second": {
            "sign": "Libra",
            "planets": ["Venus"]
          }
        }
      },
      "interpretation": {
        "overview": "Your chart reveals a powerful combination for creative, communicative careers that involve both practical skills and aesthetic sensibility.",
        "corePlacements": [
          {
            "placement": "Sun in Taurus",
            "influence": "Your Taurus Sun gives you determination, patience, and an eye for quality. You naturally build things that last and have excellent taste. You're not interested in quick wins - you want to create value that endures."
          },
          {
            "placement": "Moon in Cancer",
            "influence": "Your Cancer Moon adds emotional intelligence and nurturing abilities. You work best in environments where you can support others and create a sense of belonging. You're intuitively attuned to what people need."
          },
          {
            "placement": "Virgo Rising",
            "influence": "Your Virgo Ascendant makes you detail-oriented, analytical, and service-minded. You have a professional demeanor and take pride in doing things correctly. You're seen as competent and reliable."
          }
        ],
        "careerStrengths": [
          {
            "strength": "Communication & Teaching (Mercury in 10th House)",
            "description": "With Mercury ruling your career house (10th in Gemini), you're meant to communicate, teach, write, or work with information. You have a gift for making complex ideas accessible and engaging."
          },
          {
            "strength": "Aesthetic & Financial Sense (Venus in 2nd House)",
            "description": "Venus in your money house (2nd in Libra) indicates earning through beauty, design, relationships, or luxury goods. You understand value - both financial and aesthetic."
          },
          {
            "strength": "Building & Sustaining",
            "description": "Your Taurus Sun + Virgo Rising combination makes you excellent at taking projects from concept to completion. You're the person who actually finishes things."
          },
          {
            "strength": "Emotional Intelligence",
            "description": "Your Cancer Moon gives you an edge in any career involving people. You read rooms well, understand unspoken needs, and create emotionally safe spaces."
          }
        ],
        "idealCareerPaths": [
          "Interior Design / Architecture - Combines Taurus aesthetics with Virgo precision",
          "Content Creation / Writing - Mercury in 10th loves communicating",
          "Teaching / Coaching - Especially subjects related to wellness, design, or finance",
          "Financial Planning / Consulting - Venus in 2nd + Taurus Sun understands value",
          "HR / People Operations - Cancer Moon's nurturing + Virgo's organization",
          "Product Management - Virgo's detail + Taurus's vision + Mercury's communication",
          "Therapy / Counseling - Cancer Moon's empathy + Virgo's analytical skills"
        ],
        "workEnvironmentNeeds": [
          "Autonomy to maintain high standards (Virgo Rising hates being rushed)",
          "Aesthetic, organized physical space (Taurus + Virgo)",
          "Collaborative but not chaotic teams (Cancer Moon + Mercury in Gemini)",
          "Clear financial growth path (Venus in 2nd)",
          "Purpose-driven mission (Cancer Moon needs to care about the work)"
        ],
        "actionSteps": [
          "Seek roles that combine 2-3 of your strengths (e.g., teaching + design, or finance + communication)",
          "Don't undervalue your 'soft skills' - your emotional intelligence is a competitive advantage",
          "Create beautiful, organized systems in your work - this is where you shine",
          "Look for companies with strong values and quality products",
          "Consider developing a side business related to beauty, wellness, or education"
        ],
        "affirmation": "My unique combination of skills creates value that only I can provide."
      },
      "aiModel": "claude-3-5-sonnet",
      "createdAt": "2024-03-20T11:00:00Z"
    },
    "credits": {
      "spent": 10,
      "remaining": 7
    }
  }
}
```

---

## 4. Credit Management

### 4.1 Get Credit Balance

**Request:**
```http
GET /v1/credits/balance
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "balance": 17,
    "lifetimeEarned": 55,
    "lifetimeSpent": 38,
    "lastUpdated": "2024-03-20T11:00:00Z"
  }
}
```

### 4.2 Get Credit History

**Request:**
```http
GET /v1/credits/history?limit=10&offset=0
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": "txn_001",
        "type": "spent",
        "amount": -10,
        "balanceAfter": 17,
        "description": "AI Astrology Reading",
        "readingId": "reading_jkl012",
        "createdAt": "2024-03-20T11:00:00Z"
      },
      {
        "id": "txn_002",
        "type": "purchase",
        "amount": 50,
        "balanceAfter": 27,
        "description": "Credit Package: Popular (50 credits + 5 bonus)",
        "purchaseId": "purchase_xyz",
        "createdAt": "2024-03-19T15:30:00Z"
      },
      {
        "id": "txn_003",
        "type": "spent",
        "amount": -3,
        "balanceAfter": -23,
        "description": "AI Tarot Reading (Three-Card Spread)",
        "readingId": "reading_def456",
        "createdAt": "2024-03-19T14:45:00Z"
      }
    ],
    "pagination": {
      "total": 25,
      "limit": 10,
      "offset": 0,
      "hasMore": true
    }
  }
}
```

### 4.3 Get Available Credit Packages

**Request:**
```http
GET /v1/credits/packages
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "packages": [
      {
        "id": "starter",
        "name": "Starter Pack",
        "credits": 10,
        "bonusCredits": 0,
        "priceUsd": 4.99,
        "currency": "USD",
        "appleProductId": "com.taroot.credits.10",
        "googleProductId": "com.taroot.credits.10",
        "pricePerCredit": 0.50
      },
      {
        "id": "popular",
        "name": "Popular Pack",
        "credits": 50,
        "bonusCredits": 5,
        "totalCredits": 55,
        "priceUsd": 19.99,
        "currency": "USD",
        "appleProductId": "com.taroot.credits.50",
        "googleProductId": "com.taroot.credits.50",
        "badge": "Most Popular",
        "savings": "20% more credits",
        "pricePerCredit": 0.36
      },
      {
        "id": "premium",
        "name": "Premium Pack",
        "credits": 150,
        "bonusCredits": 30,
        "totalCredits": 180,
        "priceUsd": 49.99,
        "currency": "USD",
        "appleProductId": "com.taroot.credits.150",
        "googleProductId": "com.taroot.credits.150",
        "badge": "Best Value",
        "savings": "40% more credits",
        "pricePerCredit": 0.28
      }
    ]
  }
}
```

### 4.4 Purchase Credits (Initiate)

**Request:**
```http
POST /v1/credits/purchase
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "packageId": "popular",
  "paymentMethod": "apple_pay"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "purchaseId": "purchase_abc123",
    "status": "pending",
    "package": {
      "id": "popular",
      "credits": 55,
      "priceUsd": 19.99
    },
    "productId": "com.taroot.credits.50",
    "message": "Complete purchase through Apple Pay"
  }
}
```

### 4.5 Verify Purchase (Server-side Receipt Validation)

**Request:**
```http
POST /v1/credits/purchase/verify
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "platform": "ios",
  "receipt": "MIITtgYJKoZIhvcNAQcCoIITpzCCE6MCAQExCzAJBgUr...",
  "transactionId": "1000000123456789"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "purchaseId": "purchase_abc123",
    "status": "completed",
    "creditsAdded": 55,
    "newBalance": 72,
    "transaction": {
      "id": "txn_004",
      "type": "purchase",
      "amount": 55,
      "createdAt": "2024-03-20T11:30:00Z"
    },
    "message": "55 credits added to your account!"
  }
}
```

---

## 5. Reading History

### 5.1 Get All Readings

**Request:**
```http
GET /v1/readings?type=tarot&limit=20&offset=0
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "readings": [
      {
        "id": "reading_jkl012",
        "type": "astrology",
        "question": "What are my natural career strengths?",
        "creditsSpent": 10,
        "isFavorite": true,
        "createdAt": "2024-03-20T11:00:00Z",
        "preview": "Your chart reveals a powerful combination for creative, communicative careers..."
      },
      {
        "id": "reading_def456",
        "type": "tarot",
        "question": "What do I need to know about my relationship?",
        "creditsSpent": 3,
        "isFavorite": false,
        "createdAt": "2024-03-19T14:45:00Z",
        "preview": "Your relationship has a strong foundation but is currently facing challenges..."
      }
    ],
    "pagination": {
      "total": 45,
      "limit": 20,
      "offset": 0,
      "hasMore": true
    },
    "stats": {
      "totalReadings": 45,
      "favoriteReadings": 8,
      "totalCreditsSpent": 127
    }
  }
}
```

### 5.2 Get Single Reading (Full Details)

**Request:**
```http
GET /v1/readings/reading_def456
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reading": {
      "id": "reading_def456",
      "type": "tarot",
      "status": "completed",
      "question": "What do I need to know about my relationship?",
      "spread": "three-card",
      "cards": [
        // ... full card data
      ],
      "interpretation": {
        // ... full interpretation
      },
      "creditsSpent": 3,
      "isFavorite": false,
      "userNotes": null,
      "createdAt": "2024-03-19T14:45:00Z",
      "aiModel": "claude-3-5-sonnet"
    }
  }
}
```

### 5.3 Toggle Favorite

**Request:**
```http
PATCH /v1/readings/reading_def456/favorite
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "isFavorite": true
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "readingId": "reading_def456",
    "isFavorite": true,
    "message": "Reading added to favorites"
  }
}
```

---

## 6. Error Responses

### 6.1 Insufficient Credits

**Response (402 Payment Required):**
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_CREDITS",
    "message": "You don't have enough credits for this reading",
    "details": {
      "required": 10,
      "available": 7,
      "shortfall": 3
    },
    "action": {
      "type": "purchase_credits",
      "url": "/credits/packages"
    }
  }
}
```

### 6.2 Rate Limit Exceeded

**Response (429 Too Many Requests):**
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please wait before trying again.",
    "details": {
      "retryAfter": 45,
      "limit": 5,
      "window": "1 minute"
    }
  }
}
```

### 6.3 AI Generation Failed

**Response (503 Service Unavailable):**
```json
{
  "success": false,
  "error": {
    "code": "AI_GENERATION_FAILED",
    "message": "Unable to generate reading. Your credits have been refunded.",
    "details": {
      "creditsRefunded": 3,
      "newBalance": 22
    }
  }
}
```

### 6.4 Invalid Input

**Response (400 Bad Request):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data",
    "details": {
      "fields": {
        "question": "Question must be between 10 and 500 characters",
        "spread": "Spread must be one of: single, three-card, celtic-cross"
      }
    }
  }
}
```

---

## 7. Frontend Implementation Example (React Query)

### 7.1 Custom Hook for AI Reading

```typescript
// src/services/queries/useCreateReading.ts

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import { creditsStore } from '../../stores/creditsStore';

interface TarotReadingInput {
  question: string;
  spread: 'single' | 'three-card' | 'celtic-cross';
  selectedCards?: string[];
}

export function useCreateTarotReading() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: TarotReadingInput) => {
      const response = await api.post('/readings/tarot', input);
      return response.data.data;
    },

    onSuccess: (data) => {
      // Update local credit balance
      creditsStore.getState().updateBalance(data.credits.remaining);

      // Invalidate reading history
      queryClient.invalidateQueries({ queryKey: ['readings'] });

      // Invalidate credit balance (for sync)
      queryClient.invalidateQueries({ queryKey: ['credits'] });
    },

    onError: (error: any) => {
      if (error.response?.data?.error?.code === 'INSUFFICIENT_CREDITS') {
        // Navigate to purchase screen
        // navigation.navigate('CreditPurchase');
      }
    },
  });
}
```

### 7.2 Usage in Component

```typescript
// src/components/readings/TarotReadingScreen.tsx

import { useCreateTarotReading } from '../../services/queries/useCreateReading';

export function TarotReadingScreen() {
  const [question, setQuestion] = useState('');
  const createReading = useCreateTarotReading();

  const handleGenerateReading = async () => {
    try {
      const reading = await createReading.mutateAsync({
        question,
        spread: 'single',
      });

      // Navigate to result screen
      navigation.navigate('ReadingResult', { readingId: reading.reading.id });
    } catch (error) {
      // Error handled by onError callback
    }
  };

  return (
    <View>
      <TextInput
        value={question}
        onChangeText={setQuestion}
        placeholder="Ask your question..."
      />

      <Button
        onPress={handleGenerateReading}
        loading={createReading.isPending}
        disabled={question.length < 10}
      >
        Generate Reading (1 credit)
      </Button>

      {createReading.isError && (
        <ErrorMessage error={createReading.error} />
      )}
    </View>
  );
}
```

---

## 8. Webhook Events (Future: For Subscriptions)

If you add subscription tiers in the future, these webhook events would be useful:

```json
{
  "event": "subscription.created",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "planId": "premium_monthly",
    "status": "active",
    "currentPeriodStart": "2024-03-20T00:00:00Z",
    "currentPeriodEnd": "2024-04-20T00:00:00Z"
  }
}
```

```json
{
  "event": "subscription.canceled",
  "data": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "planId": "premium_monthly",
    "canceledAt": "2024-03-20T12:00:00Z",
    "expiresAt": "2024-04-20T00:00:00Z"
  }
}
```

---

This should give you a complete reference for implementing the API! Let me know if you need more examples for any specific endpoint.
