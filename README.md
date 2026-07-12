# 🚀 PlacementGPT

**AI-Powered Career Preparation & Placement Operating System**

PlacementGPT is a unified, AI-driven platform that acts as your personal career mentor — combining DSA practice, aptitude training, resume analysis, mock interviews, and company-specific preparation into one intelligent ecosystem.

---

## Tech Stack

| Layer | Technology |
|:---|:---|
| **Frontend** | Next.js 16 (App Router, TypeScript) |
| **Styling** | Vanilla CSS (Dark Glassmorphism) |
| **Backend** | Express.js (TypeScript) |
| **Database** | PostgreSQL + Prisma ORM |
| **AI Engine** | Ollama (Local LLM) |
| **Code Editor** | Monaco Editor |
| **Monorepo** | npm Workspaces + Turborepo |

---

## 🏗️ Project Structure

```
placementgpt/
├── apps/
│   ├── web/          # Next.js frontend (18 pages)
│   └── api/          # Express.js REST API
├── packages/
│   ├── database/     # Prisma schema & client
│   ├── shared/       # Shared types & constants
│   └── tsconfig/     # Shared TypeScript configs
├── turbo.json        # Build orchestration
└── package.json      # Workspace root
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18
- **PostgreSQL** running locally (or remote connection string)
- **Ollama** (optional, for AI features) — [Install Ollama](https://ollama.ai)

### Setup

```bash
# 1. Clone & install
git clone <repo-url>
cd placementgpt
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL connection string

# 3. Generate Prisma client
npm run db:generate

# 4. Push database schema
npm run db:push

# 5. Seed the database
npm run db:seed

# 6. Start development servers
npm run dev
```

The app will be available at:
- **Frontend**: http://localhost:3000
- **API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

### Optional: Ollama AI

```bash
# Install and pull a model
ollama pull llama3.2

# Ollama runs automatically on http://localhost:11434
```

---

## 📱 Features (Phase 1)

- ✅ **Landing Page** — Stunning hero with glassmorphism design
- ✅ **Authentication** — Email/password registration & login (JWT)
- ✅ **Dashboard** — Welcome card, placement readiness score, progress tracking
- ✅ **DSA Practice** — 15+ topics, 20+ problems with Monaco code editor
- ✅ **AI Mentor** — Chat with AI for personalized guidance
- ✅ **Smart Roadmaps** — AI-generated personalized learning paths
- ✅ **Analytics** — GitHub-style heatmap, readiness breakdown, weak areas
- ✅ **Company Prep** — 8+ company profiles with hiring processes
- ✅ **Aptitude** — Quant, logical, verbal categories
- ✅ **Core Subjects** — DBMS, OS, CN, OOP, SQL, System Design
- ✅ **Mock Interview** — Interview type selection (UI ready)
- ✅ **Resume** — Upload & analyze section (UI ready)
- ✅ **Settings** — Profile editing, logout

---

## 🗺️ Roadmap

- **Phase 2**: Aptitude quizzes, subject notes, company-specific question lists
- **Phase 3**: Resume builder, ATS analyzer, LinkedIn/GitHub review
- **Phase 4**: AI mock interviews with scoring, coding challenges
- **Phase 5**: Community forums, leaderboards, peer learning
- **Phase 6**: Admin dashboard, advanced AI features

---

## 📄 License

MIT
