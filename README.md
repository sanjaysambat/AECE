<div align="center">

<img src="assets/aece-banner.gif" alt="AECE 2.0 — Autonomous Ethical Cognition Engine" width="100%" />

<br />

### A local-first platform for ethical AI decision intelligence, governance, and accountability.

<p>
  <a href="https://aece-platform-a44j.onrender.com/"><strong>🚀 Launch Live Platform</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/sanjaysambat/AECE"><strong>Source Code</strong></a>
  &nbsp;·&nbsp;
  <a href="assets/aece-banner.svg"><strong>Vector Banner (SVG)</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/AECE_2_0_USER_GUIDE.md"><strong>User Guide</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/AECE_2_0_API_DOCUMENTATION.md"><strong>API Docs</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Version-2.0-8B5CF6?style=for-the-badge" alt="Version 2.0" />
  <img src="https://img.shields.io/badge/Architecture-pnpm%20Monorepo-0F766E?style=for-the-badge" alt="pnpm monorepo" />
  <img src="https://img.shields.io/badge/Frontend-React%2019-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Backend-Express%205-111827?style=for-the-badge&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge" alt="MIT License" />
</p>

<p><em>Evaluate decisions. Understand trade-offs. Govern AI responsibly.</em></p>

</div>

---

## ✦ What is AECE 2.0?

**AECE 2.0 (Autonomous Ethical Cognition Engine)** is a full-stack, local-first decision-support and AI governance platform. It helps teams examine decisions through multiple ethical perspectives, understand potential stakeholder impacts, assess fairness and risk, and preserve an auditable record of governance activity.

Rather than treating an AI-generated answer as an unquestionable result, AECE structures an evaluation around five ethical reasoning frameworks. The platform combines deterministic ethical evaluation, optional AI-assisted reflection, human review, workspace-level governance, risk and fairness tracking, simulations, and audit history.

> **Core principle:** AI can support ethical analysis, but consequential decisions should remain transparent, reviewable, and accountable to people.

### At a glance

| Capability | What it provides |
|---|---|
| Multi-framework cognition | Structured analysis across five ethical frameworks |
| Explainability | Framework-level reasoning, evidence, alerts, and conflicts |
| Fairness assessment | Fairness evaluation records and bias-related indicators |
| Risk intelligence | Risk register, severity, mitigation, and change history |
| Governance workflow | Configurable framework weights, reviews, and human overrides |
| Simulation & research | Scenario runs, experiment cases, and result tracking |
| AI system registry | Workspace catalogue for AI systems, models, and datasets |
| Accountability | Workspace-scoped decision history and hash-chained audit events |
| Local-first operation | Deterministic mode without a paid AI API dependency |
| Interactive motion showcase | Continuous 24-second product presentation at `/launch` |

---

## ✦ The five ethical reasoning frameworks

Each cognition analysis is evaluated through five complementary perspectives. Together, they help expose ethical trade-offs that a single score or principle could miss.

| Framework | Central question | Evaluation focus |
|---|---|---|
| **Utilitarian ethics** | Which option produces the greatest overall benefit? | Benefits, harms, and impact across affected stakeholders |
| **Deontological ethics** | Does the action respect duties, rights, and rules? | Obligations, constraints, permissions, and rule compliance |
| **Virtue ethics** | What would a person or organisation of good character do? | Integrity, honesty, responsibility, and moral character |
| **Care ethics** | Who is affected, and what do relationships require? | Vulnerability, dependency, empathy, and stakeholder relationships |
| **Contextual ethics** | What matters in this particular situation? | Domain constraints, situational context, and practical conditions |

Framework weights can be configured through the Governance Center. The deterministic cognition engine produces the structured evaluation; an enabled AI provider may add a limited reflection, but does not replace the deterministic framework scores or invent supporting evidence.

---

## ✦ Platform capabilities

### 01 — Command Center
A central operational view for decision activity, system status, and platform telemetry.

### 02 — Cognition Lab
Submit a decision scenario for multi-framework ethical analysis. Review the resulting framework outputs, evidence, alerts, and potential conflicts. The application also supports WebSocket connectivity at `/ws` for live updates.

### 03 — Explainability Lab
Inspect how the ethical frameworks contribute to an analysis and understand the reasoning behind the resulting assessment.

### 04 — Fairness Lab
Record and review fairness evaluations and bias-related indicators. The API verifies submitted demographic-parity and disparate-impact calculations server-side.

### 05 — Risk Intelligence
Maintain a persistent risk register with inherent and residual scores, severity, mitigation status, and risk change history.

### 06 — Simulation Lab
Run ethical scenarios and inspect simulation results and event timelines.

### 07 — Research Workbench
Organise ethical experiments, test cases, experiment runs, and research results.

### 08 — AI System Registry
Maintain workspace-scoped records for AI systems, models, and datasets, including their relationships and metadata.

### 09 — Governance Center
Manage normative framework weights, review decisions, and record authorised manual overrides with reasons.

### 10 — Audit Trail & Decision History
Explore decision records and append-only audit events. Audit events are linked using SHA-256 hash chaining and can be checked through the audit verification endpoint.

### 11 — Reports Center & Workspace Settings
Access reporting capabilities and manage workspace-related settings and membership.

### 12 — Workspace authentication & launch presentation
Create the initial owner account, authenticate with a session, switch between permitted workspaces, use role-based access controls, and view the interactive product motion showcase at `/launch`.

---

## ✦ How an ethical analysis works

```mermaid
flowchart TD
    A["Decision / Scenario Input"] --> B["Request Validation"]
    B --> C["Workspace & Permission Checks"]
    C --> D["Deterministic Cognition Engine"]
    D --> E1["Utilitarian"]
    D --> E2["Deontological"]
    D --> E3["Virtue Ethics"]
    D --> E4["Care Ethics"]
    D --> E5["Contextual"]
    E1 --> F["Framework-weighted Evaluation"]
    E2 --> F
    E3 --> F
    E4 --> F
    E5 --> F
    F --> G["Optional Local / Opt-in AI Reflection"]
    G --> H["Persist Analysis & Audit Event"]
    H --> I["Explainability, Review & Governance"]
    I --> J["Decision History / Reports"]
```

**Typical workflow**

1. A user submits a decision or scenario.
2. The API validates the request and resolves the user's workspace permissions.
3. The deterministic cognition engine evaluates the input across all five frameworks.
4. Configured framework weights are applied to the evaluation.
5. If configured and available, an optional AI provider can contribute a short reflection.
6. The analysis and related records are persisted.
7. Users inspect the explanation, submit a review, or apply an authorised override.
8. Governance activity is retained in the audit trail.

---

## ✦ Architecture

AECE is organised as a **TypeScript + pnpm workspace monorepo**. The React application and Express API are independently developed workspaces, while shared libraries provide database access, validation, API contracts, and generated client functionality.

```mermaid
flowchart TB
    U["User / Browser"] --> FE["React 19 + Vite 7 Frontend"]
    FE -->|REST /api/v1| API["Express 5 API Server"]
    FE <-->|WebSocket /ws| API

    API --> AUTH["Authentication & Workspace RBAC"]
    API --> COG["Cognition & Governance Services"]
    API --> DOMAIN["Risk · Fairness · Simulation · Research"]
    API --> AUDIT["Audit & Reporting Services"]

    AUTH --> DB["Drizzle ORM"]
    COG --> DB
    DOMAIN --> DB
    AUDIT --> DB

    DB --> LOCAL["PGlite — Local Development"]
    DB --> PROD["PostgreSQL — Production"]

    COG -. optional .-> OLLAMA["Local Ollama"]
    COG -. explicit opt-in .-> OPENAI["OpenAI-compatible Provider"]
```

### Monorepo layout

```text
AECE/
│
├── assets/
│   ├── aece-banner.gif               # Optimized animated README banner export
│   └── aece-banner.svg               # High-DPI bright vector fallback banner
│
├── artifacts/
│   ├── aece/                         # React + Vite frontend
│   │   └── src/
│   │       ├── components/brand/
│   │       │   └── AeceCinematicBanner.tsx
│   │       └── pages/
│   │           ├── CommandCenter.tsx
│   │           ├── CognitionLab.tsx
│   │           ├── ExplainabilityLab.tsx
│   │           ├── FairnessLab.tsx
│   │           ├── RiskIntelligence.tsx
│   │           ├── SimulationLab.tsx
│   │           ├── ResearchWorkbench.tsx
│   │           ├── AiSystemRegistry.tsx
│   │           ├── GovernanceCenter.tsx
│   │           ├── AuditTrail.tsx
│   │           ├── DecisionHistory.tsx
│   │           ├── ReportsCenter.tsx
│   │           ├── WorkspaceSettings.tsx
│   │           └── LaunchShowcase.tsx
│   │
│   ├── api-server/                   # Express 5 + TypeScript API
│   │   └── src/
│   │       ├── config/
│   │       ├── middlewares/
│   │       ├── providers/            # AI provider registry
│   │       ├── repositories/
│   │       ├── routes/v1/
│   │       ├── services/
│   │       └── lib/                  # Logging, WebSocket, server utilities
│   │
│   └── mockup-sandbox/               # UI component preview workspace
│
├── lib/
│   ├── db/                           # Drizzle schema, DB adapters, migrations
│   │   └── migrations/               # Additive SQL migrations 0001–0005
│   ├── api-spec/                     # OpenAPI specification
│   ├── api-zod/                      # Shared Zod validation schemas
│   ├── api-client-react/             # Generated React Query API client
│   └── integrations/
│       ├── openai-ai-react/
│       └── openai-ai-server/
│
├── docs/                             # Setup, API, security, deployment & reports
├── scripts/
├── .env.example
├── package.json
├── pnpm-workspace.yaml
├── render.yaml
└── README.md
```

---

## ✦ Technology stack

| Layer | Technologies |
|---|---|
| Language | TypeScript 5.9 |
| Monorepo | pnpm workspaces |
| Frontend | React 19, Vite 7 |
| Styling & UI | Tailwind CSS v4, Radix UI |
| Data fetching | TanStack React Query |
| Visualisation | Recharts, Three.js, React Three Fiber, Drei |
| Motion | Framer Motion |
| Backend | Node.js, Express 5 |
| Realtime | WebSocket (`ws`) |
| Logging | Pino, Pino HTTP |
| Database access | Drizzle ORM |
| Local database | PGlite |
| Production database | PostgreSQL |
| Validation & contracts | Zod, OpenAPI, Orval |
| Optional AI | Ollama, explicitly enabled OpenAI integration |
| Deployment | Render |

---

## ✦ Local-first AI architecture

AECE is designed to work without requiring a paid cloud AI service. The deterministic cognition engine is the core evaluation path. AI integrations are optional.

| Mode | Configuration | Behaviour |
|---|---|---|
| **Deterministic** | `AI_PROVIDER=disabled` | Runs the rule-based five-framework evaluation without an external model |
| **Local AI** | `AI_PROVIDER=ollama` | Uses a locally running Ollama service when available |
| **Cloud AI** | `AI_PROVIDER=openai` and `CLOUD_AI_ENABLED=true` | Enables the explicitly opted-in OpenAI integration when credentials/configuration are provided |

**Privacy-oriented defaults**

- No cloud AI call is required for deterministic ethical evaluation.
- Ollama can run on the developer's own machine.
- Cloud AI is an explicit configuration choice, not the default.
- The deterministic framework scores remain the basis of the evaluation; optional model reflection does not replace them.

---

## ✦ Database strategy

AECE uses Drizzle ORM with two database operating modes:

| Environment | Database | Behaviour |
|---|---|---|
| Local development | PGlite | Embedded PostgreSQL-compatible database; used when `DATABASE_URL` is not set |
| Production | PostgreSQL | Requires a valid `DATABASE_URL` connection string |

The database package contains additive SQL migrations (`0001` through `0005`). The API server verifies/applies pending migrations during startup.

For production, configure a persistent PostgreSQL service such as Neon and provide its connection string through `DATABASE_URL`. Do not rely on an ephemeral application filesystem for production data.

Related guides:
- [Local PGlite Setup](docs/LOCAL_PGLITE_SETUP.md)
- [Neon Setup](docs/NEON_SETUP.md)
- [PostgreSQL Migration Guide](docs/POSTGRESQL_MIGRATION.md)

---

## ✦ Security & governance foundations

The codebase includes several controls intended to support secure, accountable use:

- **Password protection:** passwords are derived using `scrypt` and verified with timing-safe comparison.
- **Session security:** random session tokens are stored as SHA-256 hashes and delivered using an HTTP-only cookie.
- **Workspace isolation:** workspace membership is checked before access to workspace-scoped resources.
- **Role-based access control:** supported roles include `owner`, `administrator`, `analyst`, `reviewer`, and `viewer`.
- **Input validation:** request payloads are validated with shared Zod schemas.
- **CORS and HTTP security:** explicit origin allowlists and security headers are applied; wildcard CORS is rejected in production.
- **Authentication rate limiting:** registration, login, and initial setup endpoints are rate-limited.
- **WebSocket authentication:** WebSocket connections are authenticated and scoped to permitted workspaces.
- **Audit integrity:** audit events use SHA-256 hash chaining and append-only repository operations.
- **Human oversight:** reviews and governance overrides are recorded with reasons.

> AECE is an ethical decision-support and governance tool. Its assessments are not legal advice, regulatory certification, or a substitute for qualified human judgement.

---

## ✦ Getting started

### Prerequisites

- Node.js 24 recommended (the Render deployment configuration pins Node `24.24.0`).
- pnpm package manager.
- Git.
- Optional: [Ollama](https://ollama.com/) for local model-assisted reflection.

### 1. Clone the repository

```bash
git clone https://github.com/sanjaysambat/AECE.git
cd AECE
```

### 2. Install dependencies

```bash
corepack enable
pnpm install
```

### 3. Configure environment variables

Copy the example file:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux**
```bash
cp .env.example .env
```

The example configuration uses deterministic AI mode and local PGlite by default. Review `.env.example` and adjust values only when needed.

### 4. Start the backend

Open Terminal 1 from the repository root:

```bash
pnpm --filter @workspace/api-server run dev
```

The API server runs at:

```text
http://localhost:3001
```

### 5. Start the frontend

Open Terminal 2 from the repository root:

```bash
pnpm --filter @workspace/aece run dev
```

The Vite development server runs at:

```text
http://localhost:5173
```

Open `http://localhost:5173` in your browser (or visit `http://localhost:5173/launch` for the continuous motion product presentation). The Vite development configuration is set up to work with the API server.

### Optional: enable local Ollama

Install and start [Ollama](https://ollama.com/), then pull the configured model:

```bash
ollama pull llama3.2
```

Set the following in `.env`:

```env
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.2
CLOUD_AI_ENABLED=false
```

If Ollama is unavailable, the deterministic evaluation path remains available.

---

## ✦ Environment variables

The authoritative placeholder configuration is `.env.example`. Common settings:

| Variable | Purpose |
|---|---|
| `NODE_ENV` | Runtime environment: `development`, `test`, or `production` |
| `PORT` | API server port; defaults to `3001` in development |
| `CORS_ORIGIN` | Comma-separated allowed browser origins |
| `DATABASE_URL` | PostgreSQL connection string; required in production |
| `PGLITE_DATA_DIR` | Optional persistent directory for local PGlite data |
| `PG_POOL_MAX` | PostgreSQL connection pool maximum |
| `AI_PROVIDER` | `disabled`, `ollama`, or `openai` |
| `OLLAMA_BASE_URL` | Local Ollama endpoint |
| `OLLAMA_MODEL` | Ollama model tag |
| `OLLAMA_TIMEOUT_MS` | Ollama request timeout |
| `CLOUD_AI_ENABLED` | Explicit opt-in switch for cloud AI |
| `AI_INTEGRATIONS_OPENAI_BASE_URL` | OpenAI-compatible API base URL |
| `AI_INTEGRATIONS_OPENAI_API_KEY` | API key for the enabled cloud provider |
| `LOG_LEVEL` | Pino log verbosity |
| `REQUEST_BODY_LIMIT` | Maximum request body size |

**Production notes**

- Set `NODE_ENV=production`.
- Set a valid PostgreSQL `DATABASE_URL`.
- Set `CORS_ORIGIN` to the deployed origin; do not use `*`.
- Keep `CLOUD_AI_ENABLED=false` unless cloud AI is intentionally enabled.
- Never commit `.env`, credentials, API keys, or production database URLs.

---

## ✦ Useful commands

Run these commands from the repository root.

| Command | Purpose |
|---|---|
| `pnpm install` | Install workspace dependencies |
| `pnpm run typecheck` | Type-check shared libraries and application workspaces |
| `pnpm run test` | Run available workspace test scripts |
| `pnpm run build` | Type-check and build configured workspaces |
| `pnpm --filter @workspace/api-server run dev` | Start the API in development |
| `pnpm --filter @workspace/aece run dev` | Start the frontend in development |
| `pnpm --filter @workspace/api-server run test` | Run API server tests |

Before submitting a change or deploying, run:

```bash
pnpm run typecheck
pnpm run test
pnpm run build
```

---

## ✦ API overview

The backend exposes versioned REST endpoints under `/api/v1` and a WebSocket endpoint at `/ws`.

| Area | Route prefix | Purpose |
|---|---|---|
| Health | `/api/v1/health` | Liveness, readiness, database, and AI status |
| Authentication | `/api/v1/auth` | Setup, registration, login, logout, session |
| Workspaces | `/api/v1/workspaces` | Workspace and membership management |
| Projects | `/api/v1/projects` | Workspace project records |
| AI registry | `/api/v1/ai-systems`, `/api/v1/models`, `/api/v1/datasets` | AI system, model, and dataset metadata |
| Cognition | `/api/v1/analyses` | Create and inspect ethical analyses |
| Decisions | `/api/v1/decisions` | Decision history and feedback |
| Governance | `/api/v1/governance`, `/api/v1/weights` | Overrides and framework weights |
| Scenarios | `/api/v1/scenarios` | Scenario generation |
| Fairness | `/api/v1/fairness` | Fairness evaluation records |
| Risks | `/api/v1/risks` | Risk register and mitigation |
| Simulations | `/api/v1/simulations` | Simulation runs and results |
| Research | `/api/v1/experiments` | Experiments and test cases |
| Reports | `/api/v1/reports` | Report endpoints |
| Audit | `/api/v1/audit` | Audit events and integrity verification |
| Realtime | `/ws` | Authenticated WebSocket connection |

Health endpoints:

```text
GET /api/v1/health/live
GET /api/v1/health/ready
GET /api/v1/health/db
GET /api/v1/health/ai
```

See the complete [API Documentation](docs/AECE_2_0_API_DOCUMENTATION.md) for request schemas, authentication requirements, roles, and endpoint details.

---

## ✦ Deployment

AECE includes a Render Blueprint configuration in `render.yaml`.

**Live application:**  
[https://aece-platform-a44j.onrender.com/](https://aece-platform-a44j.onrender.com/)

The configured Render service builds the frontend and backend, then starts the API server, which serves the production frontend bundle and API from the same service.

The deployment configuration:
- Installs dependencies using the frozen pnpm lockfile.
- Runs workspace type-checking.
- Builds the React frontend and Express API.
- Starts `artifacts/api-server/dist/index.cjs`.
- Uses `/api/v1/health/live` as the health-check path.
- Uses deterministic AI mode by default.
- Expects production database configuration through `DATABASE_URL`.

For deployment and production configuration details, see:
- [Render Deployment Guide](docs/AECE_2_0_RENDER_DEPLOYMENT.md)
- [Security & Deployment Guide](docs/AECE_2_0_SECURITY_AND_DEPLOYMENT_GUIDE.md)
- [Zero-Cost Render Deployment](docs/ZERO_COST_RENDER_DEPLOYMENT.md)

---

## ✦ Documentation

| Document | Description |
|---|---|
| [Setup & Installation](docs/AECE_2_0_SETUP_AND_INSTALLATION.md) | Development environment and local setup |
| [User Guide](docs/AECE_2_0_USER_GUIDE.md) | Platform workflows and module usage |
| [API Documentation](docs/AECE_2_0_API_DOCUMENTATION.md) | REST API reference |
| [Security & Deployment](docs/AECE_2_0_SECURITY_AND_DEPLOYMENT_GUIDE.md) | Security architecture and production guidance |
| [Render Deployment](docs/AECE_2_0_RENDER_DEPLOYMENT.md) | Render deployment configuration |
| [Implementation Plan](docs/AECE_2_0_IMPLEMENTATION_PLAN.md) | Implementation scope and phases |
| [Launch Readiness](docs/AECE_2_0_LAUNCH_READINESS_REPORT.md) | Launch-readiness documentation |
| [Final Completion Report](docs/AECE_2_0_FINAL_COMPLETION_REPORT.md) | Project completion summary |
| [Final Test Report](docs/AECE_2_0_FINAL_TEST_REPORT.md) | Recorded test report |
| [PGlite Setup](docs/LOCAL_PGLITE_SETUP.md) | Local embedded database |
| [Neon Setup](docs/NEON_SETUP.md) | Hosted PostgreSQL setup |

---

## ✦ Roadmap

Potential future directions for the platform:

- Expanded ethical evaluation datasets and scenario libraries.
- Additional fairness and explainability methods.
- More configurable governance policies and approval workflows.
- Richer simulation comparison and experiment analytics.
- Extended integrations with external AI systems and model registries.
- Additional export formats and governance reporting.

Roadmap items are proposals, not claims that these capabilities are already implemented.

---

## ✦ Contributing

Contributions, bug reports, and improvement suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make focused changes and add or update tests where applicable.
4. Run the project checks:

   ```bash
   pnpm run typecheck
   pnpm run test
   pnpm run build
   ```

5. Commit your changes:

   ```bash
   git commit -m "feat: describe your change"
   ```

6. Push the branch and open a Pull Request with a clear description of the change.

Please avoid committing secrets, generated build output, local database files, or dependency directories.

---

## ✦ Project author

**SANJAY**  
B.Tech — Artificial Intelligence & Data Science  
Loyola Institute of Technology

- GitHub: [@sanjaysambat](https://github.com/sanjaysambat)
- Project repository: [AECE](https://github.com/sanjaysambat/AECE)
- Live platform: [aece-platform-a44j.onrender.com](https://aece-platform-a44j.onrender.com/)

---

## ✦ License

This project is distributed under the **MIT License** (see `package.json`).

---

<div align="center">

### Building more transparent, fair, and accountable AI systems.

**AECE 2.0 — Ethical intelligence, with human accountability.**

<a href="https://aece-platform-a44j.onrender.com/"><strong>Open AECE 2.0 →</strong></a>

</div>
