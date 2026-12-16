# Nivra — AI Mental Health Platform 🧠

> AI-powered mental health and digital wellbeing platform for students.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

---

## 📁 Project Structure

```
nivra/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts       ← POST /api/auth/login
│   │   │   │   └── signup/route.ts      ← POST /api/auth/signup
│   │   │   ├── mood/route.ts            ← GET/POST /api/mood
│   │   │   ├── burnout/route.ts         ← GET/POST /api/burnout
│   │   │   ├── insights/route.ts        ← POST /api/insights (OpenAI)
│   │   │   └── messages/route.ts        ← GET/POST/DELETE /api/messages
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/                          ← Reusable primitives
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── RiskMeter.tsx
│   │   ├── layout/                      ← App shell & navigation
│   │   │   ├── AppShell.tsx
│   │   │   ├── Landing.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopBar.tsx
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.tsx
│   │   │   └── AIInsightModal.tsx
│   │   ├── therapy/
│   │   │   ├── TherapyPage.tsx
│   │   │   ├── BreathingModal.tsx
│   │   │   ├── EyeRelaxationModal.tsx
│   │   │   └── GroundingModal.tsx
│   │   ├── mood/
│   │   │   ├── MoodPage.tsx
│   │   │   └── MoodLogger.tsx
│   │   ├── insights/
│   │   │   └── InsightsPage.tsx
│   │   ├── messages/
│   │   │   ├── MessagesPage.tsx
│   │   │   └── FutureMessageModal.tsx
│   │   └── settings/
│   │       └── SettingsPage.tsx
│   │
│   ├── hooks/
│   │   ├── useMood.ts                   ← Mood state management
│   │   ├── useModal.ts                  ← Modal open/close
│   │   └── useTimer.ts                  ← Countdown timer
│   │
│   ├── lib/
│   │   ├── constants.ts                 ← Colors, mock data, config
│   │   ├── mongodb.ts                   ← DB connection with caching
│   │   ├── auth.ts                      ← JWT verification
│   │   └── utils.ts                     ← Helpers (cn, uid, etc.)
│   │
│   ├── models/
│   │   ├── User.ts
│   │   ├── Mood.ts
│   │   ├── BurnoutLog.ts
│   │   ├── FutureMessage.ts
│   │   └── TherapySession.ts
│   │
│   └── types/
│       └── index.ts                     ← Shared TypeScript types
│
├── public/
├── .env.local                           ← Never commit this
├── .env.example                         ← Safe to commit
├── .gitignore
├── next.config.mjs
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/nivra.git
cd nivra
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/nivra
JWT_SECRET=your-secret-here
NEXTAUTH_SECRET=another-secret-here
NEXTAUTH_URL=http://localhost:3000
OPENAI_API_KEY=sk-...         # Optional — AI insights work without it
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🗄️ Database (MongoDB Atlas)

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create database `nivra`
3. Whitelist your IP (or use `0.0.0.0/0` for dev)
4. Paste connection string into `MONGODB_URI`

Models are auto-created by Mongoose on first use.

---

## 🤖 AI Integration (OpenAI)

The `/api/insights` route calls OpenAI GPT-3.5-turbo.

- **With API key**: Real AI analysis of behavioral patterns
- **Without API key**: Smart rule-based fallback (no errors)

Get a key at [platform.openai.com](https://platform.openai.com)

---

## ☁️ Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Set environment variables in Vercel dashboard:
- `MONGODB_URI`
- `JWT_SECRET`
- `NEXTAUTH_SECRET`
- `OPENAI_API_KEY`

---

## 🧩 Feature Modules

| Module | Component | API Route |
|--------|-----------|-----------|
| Burnout Prediction | `DashboardPage` | `GET /api/burnout` |
| Micro-Therapy | `TherapyPage` + Modals | — |
| Mood Tracking | `MoodPage` + `MoodLogger` | `POST /api/mood` |
| Digital Guilt | `InsightsPage` | — |
| Eye Health | `DashboardPage` + `EyeRelaxationModal` | — |
| Future Messages | `MessagesPage` + Modal | `GET/POST /api/messages` |
| AI Insights | `AIInsightModal` | `POST /api/insights` |

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS + CSS-in-JS tokens
- **Charts**: Recharts
- **Backend**: Next.js API Routes
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (bcryptjs password hashing)
- **AI**: OpenAI GPT-3.5-turbo

---

## 📄 License

MIT — built with ❤️ for student mental health.

---
> Last updated: 16 Dec 2026
> Status: Open for improvements.
> Focus: Clean code & clear docs.
