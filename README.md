# MediSeg AI

MediSeg AI is a production-style **clinical imaging support** platform for hospitals, diagnostic centers, and radiology teams. It helps teams upload MRI/CT studies, run **AI-assisted triage**, visualize heatmap placeholders, generate structured summaries, manage reports, and monitor workloads from operational dashboards.

**Important:** this is **not** a diagnostic device. **AI-assisted analysis only — final medical decisions belong to licensed clinicians.**

## Stack

- **Web:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4  
- **UI:** Radix primitives + custom shadcn-style components, `lucide-react`, `recharts`, `framer-motion`  
- **Auth:** Auth.js / NextAuth v5 credentials flow with `bcryptjs`  
- **Database:** PostgreSQL + Prisma ORM  
- **Storage:** local disk under `public/uploads` via `lib/storage.ts` (swap for Vercel Blob / S3 / UploadThing)  
- **AI worker:** Python FastAPI service with pluggable `model.py` mock inference  

## Prerequisites

- Node.js 20+  
- PostgreSQL 14+  
- Python 3.11+ (for the inference worker)  

## Install (web)

```bash
cd mediseg-ai-web
cp .env.example .env
# edit .env — set DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL, ANALYZE_CALLBACK_SECRET

npm install
npx prisma db push
npm run db:seed
npm run dev
```

Visit `http://localhost:3000`.

### Seeded users

| Email | Password | Role |
|-------|----------|------|
| `admin@mediseg.ai` | `admin12345` | ADMIN |
| `doctor@mediseg.ai` | `doctor12345` | DOCTOR |
| `staff@mediseg.ai` | `staff12345` | STAFF |

New public registrations default to **STAFF**.

## Run the Python AI service

```bash
cd python-ai
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux
pip install -r requirements.txt
set PYTHONPATH=.                # Windows — optional if running from this folder
uvicorn main:app --reload --host 0.0.0.0 --port 8080
```

Set `AI_SERVICE_URL=http://localhost:8080` in the web `.env` so uploads dispatch jobs to the worker.

## Analysis flow

1. Clinician submits intake on `/dashboard/upload` → `POST /api/upload` persists `Case`, saves bytes via the storage adapter, sets status to `ANALYZING`, and **fires an async HTTP job** to `POST {AI_SERVICE_URL}/analyze` with `{ caseId, imageUrl, imageType, callbackUrl, callbackSecret }`.  
2. FastAPI acknowledges immediately, simulates inference in a background task (`model.mock_analyze`).  
3. Worker posts results to `POST /api/analyze` on the Next app with header `x-analyze-secret: ANALYZE_CALLBACK_SECRET`.  
4. Callback route verifies the secret, merges `riskScore`, `aiSummary`, `heatmapUrl`, marks the case `COMPLETE`, creates a `Report`, and appends timeline `CaseEvent`s.  

If `AI_SERVICE_URL` is unset, cases remain in `ANALYZING` until you process them manually or run a worker.

## Environment variables

See `.env.example`.

- `DATABASE_URL` — PostgreSQL connection string  
- `NEXTAUTH_SECRET` — session encryption secret  
- `NEXTAUTH_URL` — canonical app URL (e.g. Vercel deployment URL)  
- `AI_SERVICE_URL` — FastAPI base URL  
- `ANALYZE_CALLBACK_SECRET` — shared HMAC-less shared secret for the callback (rotate in production; consider signing payloads)  
- `BLOB_READ_WRITE_TOKEN` — reserved for future object storage adapter  

## Deploy notes

- **Vercel:** connect Postgres (Neon, RDS proxy, etc.), set env vars, run migrations (`prisma migrate deploy`) in CI or release phase.  
- **Worker (Railway / Render):** deploy `python-ai/` as a web service, set `PORT`, allow outbound HTTPS to your Vercel domain for callbacks.  
- **HIPAA / production:** you must add organization-grade controls (encryption, BAAs, audit logs). This repo is an architecture demo.

## Project structure (high level)

- `app/` — routes, API handlers, UI  
- `components/` — layout, clinical UI, reusable widgets  
- `lib/` — auth, db, storage abstraction, utilities  
- `prisma/` — schema + seed  
- `python-ai/` — FastAPI entry + mock model  

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Next.js dev server (Turbopack) |
| `npm run build` / `npm start` | Production build |
| `npm run db:push` | Push Prisma schema |
| `npm run db:seed` | Seed demo data |
| `npm run db:studio` | Prisma Studio |

---

MIT-like demo code — validate clinically and legally before any patient use.
