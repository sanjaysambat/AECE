![AECE 2.0 Banner](assets/aece-banner.svg)

# 🧠 AECE 2.0 — Autonomous Ethical Cognition Engine

> A full-stack, local-first AI Ethical Decision-Making, Governance, Risk, Fairness, and Explainability platform built as a TypeScript `pnpm` monorepo.

![Status](https://img.shields.io/badge/Status-Active-blue)
![Architecture](https://img.shields.io/badge/Architecture-pnpm%20Monorepo-success)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

**AECE 2.0 (Autonomous Ethical Cognition Engine)** evaluates actions and AI system decisions across five ethical reasoning frameworks and produces transparent, auditable, and explainable governance outcomes.

Every decision is scored across:
- **Utilitarian** — net benefit and harm minimization
- **Deontological** — duties, rights, and rule compliance
- **Virtue Ethics** — moral character and integrity
- **Care Ethics** — stakeholder relationships and impact
- **Contextual** — situational and domain constraints

AECE 2.0 runs cleanly out of the box with **zero paid dependencies**: it uses embedded **PGlite** (PostgreSQL in Node) for local development when `DATABASE_URL` is unset, connects to **PostgreSQL / Neon** in production, and supports deterministic rule-based cognition (`AI_PROVIDER=disabled`), local **Ollama** (`AI_PROVIDER=ollama`), or opt-in **OpenAI** (`AI_PROVIDER=openai` with `CLOUD_AI_ENABLED=true`).

---

## 🚀 Key Modules & Features

- **Command Center** — Real-time ethical decision telemetry and system status
- **Cognition Lab** — Multi-framework ethical analysis with live WebSocket (`/ws`) updates
- **Explainability Lab** — Transparent reasoning breakdown and framework attribution
- **Fairness Lab** — Fairness evaluations and bias assessment tracking
- **Risk Intelligence** — Persistent risk register and mitigation tracking
- **Simulation Lab** — Ethical scenario simulation runs and event timelines
- **Research Workbench** — Structured ethical experiments, test cases, and results
- **AI System Registry** — Catalog of AI systems, models, and datasets
- **Governance Center** — Configurable framework weights, review workflows, and manual overrides
- **Audit Trail & Decision History** — Hash-chained audit events and searchable decision logs
- **Workspace Auth & Bootstrap** — Session-cookie authentication with Initial Owner workspace setup

---

## 💻 Tech Stack

- **Monorepo**: `pnpm` workspaces + TypeScript (`~5.9`)
- **Frontend (`artifacts/aece`)**: React 19, Vite 7, Tailwind CSS v4, Radix UI, TanStack React Query, Recharts, Framer Motion, Three.js (`@react-three/fiber`, `@react-three/drei`)
- **Backend (`artifacts/api-server`)**: Node.js 24, Express 5, WebSocket (`ws`), Pino logging
- **Database (`lib/db`)**: Drizzle ORM + PostgreSQL (`pg`) / embedded PGlite (`@electric-sql/pglite`) with additive SQL migrations (`0001`–`0005`)
- **Validation & API Spec (`lib/api-spec`, `lib/api-zod`, `lib/api-client-react`)**: OpenAPI + Orval + Zod

---

## 📂 Project Structure

```text
AECE/
├── assets/
│   └── aece-banner.svg       # Project README banner
├── artifacts/
│   ├── aece/                 # React + Vite frontend (port 5173)
│   │   └── src/pages/        # CommandCenter, CognitionLab, ExplainabilityLab,
│   │                         # FairnessLab, RiskIntelligence, SimulationLab,
│   │                         # ResearchWorkbench, AiSystemRegistry, GovernanceCenter,
│   │                         # AuditTrail, DecisionHistory, ReportsCenter, WorkspaceSettings
│   ├── api-server/           # Express 5 API + WebSocket server (port 3001)
│   │   └── src/routes/v1/    # auth, workspaces, projects, registry, analyses,
│   │                         # decisions, scenarios, weights, risks, fairness,
│   │                         # simulations, experiments, governance, reports, audit, health
│   └── mockup-sandbox/       # Component preview sandbox
├── lib/
│   ├── api-client-react/     # Generated React Query hooks
│   ├── api-spec/             # OpenAPI specification & Orval config
│   ├── api-zod/              # Shared Zod schemas
│   └── db/                   # Drizzle ORM schema & additive migrations (0001–0005)
├── docs/                     # Setup, API, user guide, and Render/Neon deployment docs
├── scripts/                  # Workspace utility scripts
├── .env.example              # Environment template (PGlite / PostgreSQL / AI provider)
├── render.yaml               # Render single-service deployment blueprint
├── pnpm-workspace.yaml       # Workspace packages & dependency catalog
└── package.json              # Root typecheck, test, and build scripts
```

---

## ⚙️ Local Development Setup

### Prerequisites
- **Node.js** v20+ (v24 recommended)
- **pnpm** v10+
- *(Optional)* **Ollama** running at `http://127.0.0.1:11434` if using `AI_PROVIDER=ollama`

### 1. Clone & Install
```bash
git clone https://github.com/sanjaysambat/AECE.git
cd AECE
pnpm install
```

### 2. Configure Environment (Optional)
Copy `.env.example` to `.env` if you want to customize settings. By default:
- Leaving `DATABASE_URL` unset uses embedded **PGlite** (`./lib/db/pglite-data`) automatically.
- `AI_PROVIDER=disabled` uses deterministic 5-framework evaluation; `AI_PROVIDER=ollama` uses local Ollama with deterministic fallback.

### 3. Start Backend & Frontend (Two Terminals)

**Terminal 1 — API Server (`http://localhost:3001`):**
```bash
pnpm --filter @workspace/api-server run dev
```

**Terminal 2 — Vite Frontend (`http://localhost:5173`):**
```bash
pnpm --filter @workspace/aece run dev
```

Open **`http://localhost:5173/`** in your browser. On first launch, AECE presents the **Create Governance Workspace** screen to initialize the primary owner account.

---

## 🧪 Scripts & Production Build

Run from the repository root:

```bash
pnpm run typecheck   # TypeScript project-reference check across all packages
pnpm run test        # Run workspace tests
pnpm run build       # Typecheck + build frontend and API server bundles
```

In production (`NODE_ENV=production` with `DATABASE_URL` set):
```bash
node artifacts/api-server/dist/index.cjs
```
The Express server serves both `/api/v1/*`, `/ws`, and the compiled frontend bundle (`artifacts/aece/dist/public`) from a single origin. See [docs/AECE_2_0_RENDER_DEPLOYMENT.md](docs/AECE_2_0_RENDER_DEPLOYMENT.md) and [docs/ZERO_COST_RENDER_DEPLOYMENT.md](docs/ZERO_COST_RENDER_DEPLOYMENT.md) for deployment details.

---

## 📚 Documentation

- [Setup & Installation Guide](docs/AECE_2_0_SETUP_AND_INSTALLATION.md)
- [API Documentation](docs/AECE_2_0_API_DOCUMENTATION.md)
- [User Guide](docs/AECE_2_0_USER_GUIDE.md)
- [Local PGlite Setup](docs/LOCAL_PGLITE_SETUP.md)
- [Neon PostgreSQL Setup](docs/NEON_SETUP.md)
- [Zero-Cost Render Deployment](docs/ZERO_COST_RENDER_DEPLOYMENT.md)

---

## 👨‍💻 Author

**SANJAY**  
GitHub: https://github.com/sanjaysambat

---

## 📄 License

This project is licensed under the MIT License.
