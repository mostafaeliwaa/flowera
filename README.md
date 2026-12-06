<h1 align="center">⚡ FlowEra</h1>
<p align="center"><b>AI-powered business automation for Egyptian & MENA SMEs</b><br/>Marketing intelligence · inventory management · AI analysts that talk to your data</p>

<p align="center">
  <a href="https://floweraa.com">🌐 floweraa.com</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white"/>
  <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white"/>
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white"/>
  <img src="https://img.shields.io/badge/n8n-EA4B71?logo=n8n&logoColor=white"/>
  <img src="https://img.shields.io/badge/Groq-Llama%203.3%2070B-F55036"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white"/>
</p>

---

FlowEra started as our **graduation project** and grew into a startup. Small businesses sit on sales, inventory and ad data they never use, so FlowEra wraps that data in AI products they can act on, in **Arabic and English**.

## Products

### 🎯 AdMind: marketing intelligence
- **Pre-campaign:** predicts campaign performance before you spend.
- **In-flight:** uploads live campaign data and gets optimisation recommendations.
- **Post-campaign:** cleans results automatically and produces an audit with ROI, CPA and insights.
- **Dr. Mind chatbot:** an AI marketing analyst you chat with, including file uploads.
- Dashboards, campaign history, analytics, reports and a knowledge base per business.

### 📦 SupplyMind: inventory & operations
- Inventory, orders and invoices dashboards.
- An AI assistant that answers questions about stock and sales in plain language.
- Backend: [inventory-management-system](https://github.com/mostafaeliwaa/inventory-management-system)

### 🤖 AI data analyst (`ai-chatbot/`)
A FastAPI service that lets non-technical users **ask questions about their own spreadsheets**. It uses PandasAI with **Llama 3.3 70B on Groq**, which writes and runs the pandas code to answer.

### 📈 AdsVision (`campaign-analytics/`)
A Streamlit dashboard for social-media campaign analytics. It covers ROI/CPA KPIs, platform benchmarking, demographic heat-maps and one-click reports.

## Architecture

```mermaid
graph LR
    U[Business user] --> W["Next.js web app<br/>AdMind · SupplyMind"]
    W --> API["Next.js API routes<br/>(orchestrator)"]
    API --> ML["Python ML services<br/>FastAPI"]
    API --> DB[(PostgreSQL)]
    ML --> LLM["LLMs<br/>Groq · Llama 3.3"]
```

The orchestration layer was first built as **n8n workflows** (see [`n8n-workflows/`](n8n-workflows/)). It was later migrated into native Next.js API routes for speed and simplicity. The full story is in [`docs/n8n-architecture.md`](docs/n8n-architecture.md).

## Repository layout

```
├── web/                  # Next.js 14 app: landing page, AdMind, SupplyMind, API routes (AR/EN)
├── ai-chatbot/           # FastAPI + PandasAI + Groq "chat with your data" service
├── campaign-analytics/   # AdsVision Streamlit dashboard
├── n8n-workflows/        # original n8n orchestration (main router + 4 sub-flows)
├── legacy-frontend/      # first HTML/JS prototype (marketing + inventory)
├── deploy/               # docker-compose, Nginx config, CI/CD workflow
└── docs/                 # architecture write-ups
```

## Run locally

```bash
# web app
cd web
cp .env.example .env.local      # fill in DB + service URLs
npm install
npm run dev

# AI data analyst
cd ai-chatbot
pip install -r requirements.txt
export GROQ_API_KEY=...
uvicorn main:app --reload
```

**Production setup:** Docker images built in CI and deployed to a VPS behind Nginx with HTTPS. See [`deploy/`](deploy/).

## Team

Built by **Mostafa Eliwa** (team lead), Ahmed, Menna and Saif.

---
<p align="center">Made in Egypt 🇪🇬</p>
