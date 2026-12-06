# FlowEra — n8n Orchestration Architecture

> How the marketing intelligence pipeline was built with n8n and later migrated to native Next.js API routes.

---

## Table of Contents

1. [System Overview](#system-overview)
2. [The Three Layers](#the-three-layers)
3. [n8n Main Flow — The Router](#n8n-main-flow--the-router)
4. [Sub-Workflows in Detail](#sub-workflows-in-detail)
5. [Migration to Next.js API Routes](#migration-to-nextjs-api-routes)
6. [What Next.js Added Beyond n8n](#what-nextjs-added-beyond-n8n)
7. [File Reference](#file-reference)

---

## System Overview

FlowEra's AI marketing engine is a **three-tier system**:

```mermaid
graph LR
    A["Next.js Frontend<br/>(floweraa.com)"] --> B["Orchestrator<br/>(n8n → Next.js API)"]
    B --> C["Python ML Backend<br/>(marketing-service.onrender.com)"]
    B --> D["PostgreSQL<br/>(flowera_db)"]
```

The **orchestrator** layer is the focus of this document. It was originally implemented as a set of **n8n workflows** running on the VPS (`n8n-auto.fixzzone.com`), and has since been replaced by **Next.js API routes** running inside the FlowEra container.

---

## The Three Layers

| Layer | Technology | Location | Role |
|:------|:-----------|:---------|:-----|
| **Frontend** | Next.js (React) | `flow-era-landing/` → Docker → `floweraa.com` | User-facing dashboard (AdMind) |
| **Orchestrator** | ~~n8n~~ → Next.js API Routes | ~~`n8n-auto.fixzzone.com`~~ → `/api/admind/*` | Routes requests, cleans data, saves to DB |
| **ML Backend** | Python (FastAPI) | `marketing-service.onrender.com` | AI models, chatbot, recommendations |
| **Database** | PostgreSQL 15 | `postgres-db` container on VPS | Stores campaigns, recommendations, chat history, user knowledge |

---

## n8n Main Flow — The Router

> **File:** [main_flow.json](../n8n-workflows/main_flow.json)

The master workflow exposed a single webhook endpoint:

```
POST https://n8n-auto.fixzzone.com/webhook/api/automation-marketing-service
```

It accepted a JSON body with a `scenario` field and used a **Switch node** to route to the correct sub-workflow:

```mermaid
flowchart TD
    W["🌐 Webhook<br/>POST /api/automation-marketing-service"] --> S{"🔀 Switch<br/>body.scenario"}
    S -->|"post_campaign"| PC["📊 Call post_campaign"]
    S -->|"pre_campaign"| PRE["🎯 Call pre_campaign"]
    S -->|"ongoing_campaign"| OG["📈 Call ongoing_campaign"]
    S -->|"chat_bot"| CB["🤖 Call chatbot_marketing"]
    PC --> R["📤 Respond to Webhook"]
    PRE --> R
    OG --> R
    CB --> R
```

Each branch calls a **sub-workflow** via `executeWorkflow`, waits for it to complete (`waitForSubWorkflow: true`), then passes the result to a single **Respond to Webhook** node.

---

## Sub-Workflows in Detail

### 1. Chatbot Marketing

> **File:** [chatbot_marketing.json](../n8n-workflows/chatbot_marketing.json)

**Purpose:** Handle Dr. Mind AI chat interactions — text messages and file uploads.

```mermaid
flowchart TD
    T["⚡ Trigger<br/>(from main flow)"] --> IF{"❓ Is chat_text empty?"}
    IF -->|"Yes (has file)"| UP["📎 Upload File<br/>POST /chatbot/upload_file"]
    IF -->|"No (text only)"| CH["💬 Chat<br/>POST /chatbot/chat"]
    CH --> EF["✏️ Edit Fields<br/>Format response"]
```

**Data flow:**
- Receives `body.chat_text`, `body.session_id`, `body.user_id`
- If text is empty → assumes file upload → sends binary to `/chatbot/upload_file`
- If text exists → sends `{ query, session_id }` to `/chatbot/chat`
- Returns `{ user_id, chat_bot_response, session_id, status }`

---

### 2. Pre-Campaign

> **File:** [pre_campaign.json](../n8n-workflows/pre_campaign.json)

**Purpose:** Generate AI-powered recommendations *before* launching a campaign based on parameters (platform, budget, audience).

```mermaid
flowchart TD
    T["⚡ Trigger"] --> EF1["✏️ Edit Fields<br/>Prepare payload"]
    EF1 --> REC["🎯 HTTP Request<br/>POST /recommendation/pre-campaign/predict"]
    REC --> DB["🗄️ Insert into<br/>recommendations table"]
    REC --> EF2["✏️ Edit Fields<br/>Format output"]
    DB --> EF2
```

**Data flow:**
- Receives campaign parameters (platform, interest, objective, gender, age, budget, duration)
- Calls the ML prediction endpoint
- **Parallel:** Saves recommendation to `public.recommendations` in Postgres AND formats the response
- Returns the prediction text and metadata

---

### 3. Post-Campaign

> **File:** [post_campaign-sce.json](../n8n-workflows/post_campaign-sce.json)

**Purpose:** Analyze completed campaign data — clean it, generate recommendations, and return insights with an LLM summary.

```mermaid
flowchart TD
    T["⚡ Trigger"] --> AC["🧹 Auto Clean<br/>POST /auto-clean/clean-data"]
    AC --> SO1["🔄 Split Out<br/>(data rows)"]
    AC --> M["🔀 Merge Results"]
    SO1 --> CF["📁 Convert to CSV"]
    CF --> REC["🤖 Recommendation Engine<br/>POST /recommendation/post-campaign/upload"]
    REC --> SO2["🔄 Split Out<br/>(results)"]
    REC --> M
    SO2 --> DB["🗄️ Insert to DB"]
    DB --> M
    M --> EF["✏️ Edit Fields<br/>Final output"]
```

**Data flow:**
1. Raw CSV uploaded → sent to Auto Clean API
2. Cleaned data split into rows → converted back to CSV
3. CSV fed to post-campaign recommendation engine
4. Results split and saved to DB (async)
5. **3-way Merge:** cleaned data + recommendations + DB confirmation
6. Returns `{ Cleaned_data, recommendation_resulets, user_id, LLM_Summary }`

---

### 4. Ongoing Campaign

> **File:** [ongoing_campaign.json](../n8n-workflows/ongoing_campaign.json)

**Purpose:** Analyze *in-flight* campaign data for mid-course corrections.

```mermaid
flowchart TD
    T["⚡ Trigger"] --> AC["🧹 Auto Clean<br/>POST /auto-clean/clean-data"]
    AC --> SO["🔄 Split Out"]
    AC --> M["🔀 Merge"]
    SO --> CF["📁 Convert to CSV"]
    CF --> REC["📈 Recommendation<br/>POST /recommendation/in-flight/upload"]
    REC --> SO2["🔄 Split Out"]
    REC --> M
    SO2 --> DB["🗄️ Insert to DB"]
    DB --> M
    M --> EF["✏️ Edit Fields"]
```

Identical pipeline to post-campaign, but hits the `/recommendation/in-flight/upload` endpoint which uses a different ML model optimized for ongoing campaigns.

---

## Migration to Next.js API Routes

The n8n workflows were replaced by Next.js API routes that call the Python ML service **directly**. This eliminated n8n as a middleman and gave the Next.js app full control over error handling, authentication, and data enrichment.

### Route Mapping

| n8n Sub-Workflow | Next.js API Route | ML Endpoints Called |
|:------|:------|:------|
| `chatbot_marketing` | [/api/admind/chat/route.ts](../web/src/app/api/admind/chat/route.ts) | `/chatbot/chat`, `/chatbot/upload_file`, `/chatbot/clear_session` |
| `pre_campaign` | [/api/admind/scenario/pre-campaign/route.ts](../web/src/app/api/admind/scenario/pre-campaign/route.ts) | `/recommendation/pre-campaign/predict` |
| `post_campaign` | [/api/admind/scenario/post-campaign/route.ts](../web/src/app/api/admind/scenario/post-campaign/route.ts) | `/auto-clean/clean-data` + `/recommendation/post-campaign/upload` |
| `ongoing_campaign` | [/api/admind/scenario/ongoing-campaign/route.ts](../web/src/app/api/admind/scenario/ongoing-campaign/route.ts) | `/auto-clean/clean-data` + `/recommendation/in-flight/upload` |

### Architecture Before & After

````carousel
```mermaid
graph TD
    subgraph "BEFORE — n8n Orchestration"
        F1["Next.js Frontend"] -->|"POST /webhook/..."| N["n8n<br/>(n8n-auto.fixzzone.com)"]
        N -->|"HTTP Requests"| ML1["Python ML Service"]
        N -->|"Postgres Node"| DB1["PostgreSQL"]
    end
```
<!-- slide -->
```mermaid
graph TD
    subgraph "AFTER — Direct Next.js API"
        F2["Next.js Frontend"] -->|"fetch /api/admind/..."| API["Next.js API Routes<br/>(/api/admind/*)"]
        API -->|"fetch()"| ML2["Python ML Service"]
        API -->|"pg query()"| DB2["PostgreSQL"]
    end
```
````

### Key Differences

| Aspect | n8n Approach | Next.js Approach |
|:-------|:------------|:-----------------|
| **Routing** | Single webhook + Switch node | Separate route files per feature |
| **Auth** | None (open webhook) | JWT-based `getAuthUser()` on every request |
| **Error handling** | n8n default (opaque 500s) | Detailed error messages returned to frontend |
| **Data format** | Had to convert JSON → CSV → file for ML | Passes `FormData` / JSON directly |
| **DB access** | n8n Postgres node (GUI-configured) | Raw SQL via `pg` client |
| **Timeouts** | n8n execution timeout | 30s `AbortController` per request |

---

## What Next.js Added Beyond n8n

The migration wasn't just a 1:1 port. The Next.js routes introduced features that were impossible or impractical in n8n:

### 1. Knowledge Injection (Chat Route)
```
Lines 21-39 of chat/route.ts
```
Before sending a message to the AI, the route fetches the user's `MEMORY.md` and `USER.md` files from the `user_knowledge` table and prepends them as context:

```
[IMPORTANT CONTEXT]
- Your Memory: <accumulated facts>
- User Preferences: <user prefs>
- Your Identity: You are Dr. Mind...
```

This gives Dr. Mind persistent memory across sessions — something n8n had no mechanism for.

### 2. Autonomous Learning (Chat Route)
```
Lines 79-103 of chat/route.ts
```
The AI can emit special tags in its response:
- `[LEARN_MEMORY: <fact>]` → appends to `MEMORY.md` in the DB
- `[LEARN_USER: <preference>]` → appends to `USER.md` in the DB

The route intercepts these tags, writes to the DB, and strips them from the visible response. The AI literally **learns about the user** over time.

### 3. Chat Persistence (Chat Route)
```
Lines 106-130 of chat/route.ts
```
Every message exchange is saved to `chat_sessions` and `chat_messages` tables, enabling conversation history in the UI.

### 4. Arabic Text Sanitization (Chat Route)
```
Lines 14-19 of chat/route.ts
```
Replaces Arabic punctuation (`،`, `؟`, `؛`) with ASCII equivalents to prevent the Python backend's JSON parser from choking.

### 5. Enum Validation (Pre-Campaign Route)
```
Lines 6-15 of pre-campaign/route.ts
```
The `pickEnum()` helper validates and normalizes user input against the ML model's expected enum values, preventing 422 errors from the Python backend.

---

## File Reference

### n8n Workflow Exports (Repo Root)

| File | Workflow Name | n8n ID |
|:-----|:-------------|:-------|
| [main_flow.json](../n8n-workflows/main_flow.json) | `Marketing_service` | `wx2Z1f7IQ8szkzviPQLAx` |
| [chatbot_marketing.json](../n8n-workflows/chatbot_marketing.json) | `chatbot_marketing` | `0s70eclgiehYbFDOEM_Z8` |
| [pre_campaign.json](../n8n-workflows/pre_campaign.json) | `pre_campaign` | `03kvO4SVfXLboBthUcfGl` |
| [post_campaign-sce.json](../n8n-workflows/post_campaign-sce.json) | `post_campaign` | `NdDR2kewqj9wO2DB` |
| [ongoing_campaign.json](../n8n-workflows/ongoing_campaign.json) | `ongoing_campaign` | `upAS8tH7wmJk16vn` |

### Next.js API Routes (Replacements)

| Route | Purpose |
|:------|:--------|
| [chat/route.ts](../web/src/app/api/admind/chat/route.ts) | Chatbot + knowledge injection + learning |
| [chat/upload/route.ts](../web/src/app/api/admind/chat/upload/route.ts) | File upload for chatbot |
| [scenario/pre-campaign/route.ts](../web/src/app/api/admind/scenario/pre-campaign/route.ts) | Pre-campaign predictions |
| [scenario/post-campaign/route.ts](../web/src/app/api/admind/scenario/post-campaign/route.ts) | Post-campaign analysis |
| [scenario/ongoing-campaign/route.ts](../web/src/app/api/admind/scenario/ongoing-campaign/route.ts) | In-flight campaign analysis |

### External Services

| Service | URL | Purpose |
|:--------|:----|:--------|
| ML Backend | `https://marketing-service.onrender.com` | AI models, chatbot, data cleaning |
| n8n Instance | `https://n8n-auto.fixzzone.com` | Original orchestrator (still running, but bypassed) |
| PostgreSQL | `postgres-db:5432` / `flowera_db` | Application database |
