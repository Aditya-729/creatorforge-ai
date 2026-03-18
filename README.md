# CreatorForge AI

> AI-powered content generation platform. Enter a topic, choose your format and tone, optionally apply a creator-inspired writing style, and get polished, platform-ready content in seconds.

---

## Features

- Generate content for 6 platforms: YouTube scripts, LinkedIn posts, Twitter/X threads, Instagram captions, blog intros, cold emails
- 6 tone options: professional, casual, persuasive, educational, viral, storytelling
- 3 length options with platform-appropriate word counts
- 8 creator-inspired style presets (Alex Hormozi, Ali Abdaal, MrBeast, Justin Welsh, Codie Sanchez, and more)
- Refine generated content: shorten, add stronger hook, improve CTA, convert format, and more
- Copy to clipboard with visual feedback
- Export content as `.txt`
- Generation history stored in localStorage (last 20 entries)
- Supports OpenAI (GPT-4o) or Perplexity — switchable via environment variable

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, TypeScript, Express |
| Validation | Zod (client + server) |
| AI | OpenAI GPT-4o or Perplexity Sonar |
| Security | Helmet, CORS, express-rate-limit |
| Forms | React Hook Form |

---

## Architecture

```
creatorforge-ai/
├── client/                    # React + Vite frontend
│   └── src/
│       ├── components/        # UI components
│       ├── hooks/             # useLocalStorage, useClipboard
│       ├── services/          # API client (axios)
│       ├── types/             # Shared TypeScript types
│       └── App.tsx
│
└── server/                    # Express backend
    └── src/
        ├── config/            # env.ts — validated env vars
        ├── controllers/       # Request handlers
        ├── data/              # stylePresets.ts
        ├── middleware/        # validate.ts, errorHandler.ts
        ├── prompts/           # promptBuilder.ts — full prompt system
        ├── routes/            # API routes
        ├── services/          # aiProvider, openaiProvider, perplexityProvider, contentService
        ├── types/             # TypeScript interfaces
        └── utils/             # AppError, ValidationError, AIProviderError
```

**Request flow:**
```
Client → POST /api/generate → validateBody (Zod) → contentController
  → contentService → buildGenerationPrompt → callAI (provider abstraction)
  → openaiProvider OR perplexityProvider → parse JSON response → return
```

---

## Setup

### Prerequisites
- Node.js 18+
- An OpenAI or Perplexity API key

### 1. Clone and install

```bash
git clone <repo-url>
cd creatorforge-ai

# Install all dependencies
npm run install:all
```

Or install individually:
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Configure environment

```bash
cd server
cp .env.example .env
```

Edit `.env`:

```env
AI_PROVIDER=openai          # or "perplexity"
OPENAI_API_KEY=sk-...       # required if using openai
PERPLEXITY_API_KEY=pplx-... # required if using perplexity
```

### 3. Run

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Open: http://localhost:5173

---

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `AI_PROVIDER` | Yes | `openai` | `openai` or `perplexity` |
| `OPENAI_API_KEY` | If using OpenAI | — | Your OpenAI API key |
| `OPENAI_MODEL` | No | `gpt-4o` | OpenAI model to use |
| `PERPLEXITY_API_KEY` | If using Perplexity | — | Your Perplexity API key |
| `PERPLEXITY_MODEL` | No | `llama-3.1-sonar-large-128k-online` | Perplexity model |
| `PORT` | No | `3001` | Server port |
| `CLIENT_URL` | No | `http://localhost:5173` | CORS allowed origin |
| `RATE_LIMIT_MAX` | No | `100` | Max requests per window |

---

## API Routes

### `POST /api/generate`
Generate content from scratch.

```json
{
  "topic": "Why most people fail at building habits",
  "contentType": "linkedin_post",
  "tone": "persuasive",
  "length": "medium",
  "creatorStyle": "alex-hormozi-inspired",
  "targetAudience": "Entrepreneurs and founders",
  "platformGoal": "Drive newsletter signups"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "The Habit Trap Nobody Talks About",
    "content": "...",
    "summary": "...",
    "hashtags": ["#habits", "#productivity"],
    "cta": "...",
    "metadata": { "contentType": "linkedin_post", "tone": "persuasive", ... }
  }
}
```

### `POST /api/refine`
Refine existing content.

```json
{
  "originalContent": "...",
  "refineMode": "add_stronger_hook",
  "creatorStyle": "viral-short-form-style"
}
```

**Refine modes:** `make_shorter` | `make_more_engaging` | `make_more_professional` | `add_stronger_hook` | `improve_cta` | `convert_to_thread` | `convert_to_linkedin`

### `GET /api/styles`
Returns all 8 creator-inspired style presets with full metadata.

### `GET /api/health`
Returns server status and active AI provider.

---

## Screenshots

> _Add screenshots here after running the app_

---

## Switching AI Providers

**OpenAI:**
```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-your-key
OPENAI_MODEL=gpt-4o
```

**Perplexity:**
```env
AI_PROVIDER=perplexity
PERPLEXITY_API_KEY=pplx-your-key
PERPLEXITY_MODEL=llama-3.1-sonar-large-128k-online
```

No code changes needed — the provider abstraction handles the rest.

---

## Ethical Note on Creator-Inspired Styles

The "creator-inspired style" feature draws on **broad stylistic traits** only — things like sentence length, hook aggressiveness, energy level, and structural patterns. It does not copy, impersonate, or reproduce any creator's actual words, phrases, or specific content. Every piece of output is original content generated by the AI, inspired by a communication style, not a person. Users own and are responsible for all generated content.

---

## Future Improvements

- User authentication and saved workspaces
- Team collaboration features
- Content calendar integration
- A/B testing two styles side-by-side
- Analytics on generated content performance
- Fine-tuned models for specific niches
- Webhook support for CMS integrations

---

## Resume Bullet Points

1. Built a full-stack AI content generation platform using React, TypeScript, Node.js, and Express with support for dual AI providers (OpenAI GPT-4o and Perplexity) via environment-variable-driven provider abstraction
2. Engineered a structured prompt system with content-type templates, tone modifiers, length modifiers, and 8 creator-inspired style presets, each with granular attributes (hook aggressiveness, energy level, CTA style)
3. Implemented Zod schema validation on both client and server, centralized error handling middleware, rate limiting, CORS, and Helmet security headers for production-ready API hardening
4. Designed a responsive, dark-mode SaaS UI with Tailwind CSS and Framer Motion, including animated loading skeletons, collapsible sections, copy-to-clipboard feedback, and localStorage-based generation history
5. Architected a clean monorepo with separated concerns: provider services, prompt builders, Zod validators, typed API contracts, and reusable React hooks — demonstrating production-grade TypeScript patterns throughout

---

## 1-Minute Interview Explanation

"CreatorForge AI is a full-stack content generation platform I built to solve a real problem: creating platform-specific content at scale is time-consuming and requires knowing the nuances of each format. The app lets users enter a topic, choose a content type like a LinkedIn post or YouTube script, pick a tone and length, and optionally apply a creator-inspired writing style. On the backend, I built a structured prompt engineering system that combines all these settings into a precise AI prompt. I abstracted the AI provider so you can switch between OpenAI and Perplexity with a single environment variable. The frontend is a clean React + TypeScript SaaS UI with real-time loading states, content refinement, copy/export, and generation history. The whole thing is production-hardened with Zod validation, rate limiting, Helmet, and centralized error handling."

---

## 10 Interview Questions & Answers

**1. How does the AI provider abstraction work?**
The `aiProvider.ts` service reads `AI_PROVIDER` from the environment and delegates to either `openaiProvider.ts` or `perplexityProvider.ts`. Both implement the same function signature returning `AIProviderResponse`, so the rest of the codebase is completely provider-agnostic. Switching providers requires only an env var change.

**2. How did you approach prompt engineering?**
I built a `promptBuilder.ts` module that composes prompts from five layers: a system prompt defining the AI's role and output format, a content-type template with platform-specific structural rules, a tone modifier, a length modifier, and an optional creator-style modifier. Each layer is independently maintained, making the system easy to extend.

**3. How do you handle errors across the stack?**
The server has a custom `AppError` class hierarchy (`ValidationError`, `AIProviderError`, `ConfigurationError`) with HTTP status codes. A centralized Express error middleware catches all errors and returns consistent JSON responses. The client's API service extracts user-friendly messages from Axios errors, including specific handling for timeouts, network failures, and 401/429 responses.

**4. Why Zod for validation?**
Zod provides runtime type safety that TypeScript alone can't give you. I use it on the server to validate all incoming request bodies against strict schemas, and the same type definitions are shared with the frontend. It also gives clean, structured error messages that I surface directly to the user.

**5. How does the creator-inspired style system work ethically?**
Each style preset defines abstract stylistic traits — hook aggressiveness, sentence length, energy level, CTA style — not actual content from any creator. The prompt explicitly instructs the AI to produce original content inspired by a communication style, not to imitate a person. This is the same approach used by writing coaches who teach "write with the energy of X" without copying their work.

**6. How is the frontend state managed?**
I used React's built-in `useState` and `useCallback` hooks — no external state library needed at this scale. The generation history is persisted via a custom `useLocalStorage` hook. The form state lives in `GeneratorForm` and is lifted to `App` only when submitted, keeping components focused.

**7. What security measures did you implement?**
Helmet sets secure HTTP headers, CORS restricts origins to the configured client URL, express-rate-limit prevents abuse, request body size is capped at 10kb, and all inputs are validated with Zod before reaching business logic. API keys never leave the server.

**8. How would you scale this for production?**
I'd add Redis for rate limiting across multiple instances, a job queue (BullMQ) for async generation, a database for user accounts and saved content, CDN for the frontend, and monitoring with structured logging. The provider abstraction already makes it easy to add new AI providers or route to different models based on content type.

**9. Why did you choose Vite over Create React App?**
Vite's dev server uses native ES modules for near-instant HMR, and its build output is significantly smaller and faster than CRA's webpack-based build. The proxy configuration in `vite.config.ts` also makes local API development seamless without CORS issues.

**10. How would you add authentication?**
The architecture is auth-ready: I'd add a `middleware/auth.ts` JWT verification middleware, a `POST /api/auth/login` route, and wrap protected routes with the middleware. On the frontend, I'd add an auth context and protected route wrapper. The existing error handling infrastructure already handles 401 responses gracefully.
