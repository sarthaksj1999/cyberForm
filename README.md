## Database Migration from MongoDB to MySQL with Sequelize

### ⚠️ IMPORTANT: Database Migration Status

This project has been migrated from MongoDB/Mongoose to MySQL/Sequelize. Here's what has been completed:

#### ✅ Completed

- Sequelize configuration and database client setup
- Converted models: User, ResumeSteps, Report, BusinessQuestionModel, Assessment, SecurityQuestion, ContactPenTest
- Updated services: formservices.js
- Updated sample route: `/api/get/current-step`
- Database creation script and test setup

#### 🚧 Still Needed

- Update remaining API routes to use Sequelize syntax
- Migrate existing MongoDB data to MySQL
- Update any remaining Mongoose imports
- Test all endpoints

### Quick Setup for MySQL

1. **Install MySQL** (if not already installed)

2. **Set up environment variables**

   ```powershell
   cp .env.example .env
   ```

   Edit `.env` with your MySQL credentials:

   ```
   DATABASE_URL=mysql://username:password@localhost:3306/cybersecurity_db
   ```

3. **Create database**

   ```powershell
   node create-database.js
   ```

4. **Test the setup**

   ```powershell
   node test-sequelize.js
   ```

5. **Run the application**
   ```powershell
   npm run dev
   ```

### Migration Commands

#### Quick Commands for PowerShell

```powershell
# Install dependencies (already done)
npm install sequelize mysql2 dotenv

# Create database
node create-database.js

# Test Sequelize setup
node test-sequelize.js

# Run development server
npm run dev
```

### Key Changes Made

1. **Database Client** (`src/app/utils/config/`):

   - `db.js` - Updated to use Sequelize instead of Mongoose
   - `sequelize.js` - New Sequelize client configuration
   - `init.js` - Database initialization and sync

2. **Models** (`src/app/utils/models/`):

   - All models converted to Sequelize syntax
   - JSON fields used for complex nested objects
   - Proper indexes and relationships defined

3. **Services** (`src/app/utils/services/`):

   - `formservices.js` - Updated to use Sequelize queries (`findOne({ where: {...} })`)

4. **Query Syntax Changes**:

   ```js
   // Before (Mongoose)
   const user = await User.findOne({ email });

   // After (Sequelize)
   const user = await User.findOne({ where: { email } });
   ```

### Data Migration Strategy

To migrate existing MongoDB data to MySQL:

1. **Export MongoDB collections**:

   ```powershell
   mongoexport --uri="mongodb://..." --collection=users --out=users.json
   mongoexport --uri="mongodb://..." --collection=reports --out=reports.json
   # ... repeat for all collections
   ```

2. **Transform and import**:

   - Create migration script to read JSON files
   - Transform ObjectIds to appropriate format
   - Use Sequelize `bulkCreate()` for efficient inserts

3. **Verify data integrity**:
   - Compare record counts
   - Spot-check critical records
   - Test application functionality

### Common Migration Issues

- **JSON fields**: MySQL 5.7+ required for JSON support
- **ObjectIds**: Convert MongoDB ObjectIds to strings or integers
- **Array fields**: Store as JSON in MySQL
- **Timestamps**: Ensure proper timezone handling
- **Unique constraints**: Add proper indexes

---

## Project overview

This repository is a Next.js app (app-router) that implements a multi-step cybersecurity/business questionnaire, submits the collected data to server API routes, calls an external risk-analysis service, and persists results and partial form data to MySQL. The front end provides a step-by-step form, review screens, and report views.

This README summarizes the technologies used, the available API routes, an annotated request-flow diagram (front-end → API → external service → DB), and concrete suggestions and code snippets for where and how to add logging or debugging. Use this as a quick onboarding and troubleshooting guide.

## High-level tech stack

- Next.js (App Router) — React-based UI and serverless API route handlers under `src/app/api/*`.
- React + client components for the multi-step form in `src/app/(front_end)/submit-form/*`.
- Form handling: Formik / yup (used in form step components).
- HTTP client: axios via `src/app/utils/config/axiosInstance.js`.
- Database: MySQL using Sequelize ORM. DB helper: `src/app/utils/config/sequelize.js`.
- Authentication: JWT-based auth and middleware `src/app/utils/middlewares/authMiddleware.js`.
- Server-side services and business logic: `src/app/utils/services/*` (authService, formservices, reportService, emailService).
- Sequelize models in `src/app/utils/models/*` (report, assessment, businessQuestionsModel, securityquestions, usermodel, resumeSteps).
- External service: the repository forwards certain payloads (including files/base64) to an external risk analysis API (example host visible in service code).

## Project structure (high-level important files)

- `src/app/(front_end)/submit-form/` — multi-step form components and orchestrator (Form2.jsx, steps/\*, Review.jsx).
- `src/app/api/` — server handlers for submit, parse, auth, get-report, admin endpoints.
- `src/app/utils/config/db.js` — MongoDB connection.
- `src/app/utils/config/axiosInstance.js` — configured axios client used for external calls.
- `src/app/utils/services/` — core business logic that composes external API calls and DB writes.
- `src/app/utils/models/` — Mongoose schemas.

## API routes (summary and purpose)

Below are the main API route paths (files are inside `src/app/api/*`). If you want a line-by-line explanation of any single route, tell me which file and I'll open it and summarize.

- `POST /api/submit` — final submit orchestration. Calls external report API, saves business/assessment/security docs and final report. File: `src/app/api/submit/route.js`.
- `POST /api/submit/save_exit` — save partial progress and send save-exit email. File: `src/app/api/submit/save_exit/route.js`.
- `POST /api/submit/business-questions` — save/update business questions. File: `src/app/api/submit/business-questions/route.js`.
- `POST /api/submit/security-questions` — save/update security questions. File: `src/app/api/submit/security-questions/route.js`.
- `POST /api/submit/assessment` — save/update assessment answers. File: `src/app/api/submit/assessment/route.js`.
- `POST /api/get-report` — proxy / wrapper to external report endpoint. File: `src/app/api/get-report/route.js`.
- `POST /api/parse-assessment` — accepts uploaded assessment PDF, saves to `public/uploads` and forwards to external parser. File: `src/app/api/parse-assessment/route.js`.
- `POST /api/get/assessment-score` — handles multipart upload and forwards to external parse service. File: `src/app/api/get/assessment-score/route.js`.

- Auth endpoints:

  - `POST /api/auth/generate-otp` — generate OTP and send via email/SMS. File: `src/app/api/auth/generate-otp/route.js`.
  - `POST /api/auth/verify-otp` — verify OTP and issue JWT. File: `src/app/api/auth/verify-otp/route.js`.
  - `POST /api/auth/save-rating` — save rating and create uniqueId for an inbound form. File: `src/app/api/auth/save-rating/route.js`.
  - `POST /api/auth/user-login` — user login/lookup; triggers OTP send if necessary. File: `src/app/api/auth/user-login/route.js`.

- Data retrieval / admin:
  - `GET /api/get/current-step` — returns current in-progress uniqueId for user. File: `src/app/api/get/current-step/route.js`.
  - `GET /api/get/get_old_data` — fetch saved resumeSteps. File: `src/app/api/get/get_old_data/route.js`.
  - `GET /api/get/get-user` — returns user info from JWT. File: `src/app/api/get/get-user/route.js`.
  - `GET /api/get/user-forms` — all saved form documents for user. File: `src/app/api/get/user-forms/route.js`.
  - `GET /api/get/user-reports` — report list for authenticated user. File: `src/app/api/get/user-reports/route.js`.
  - `GET /api/get/single-report` — report + documents for `uniqueId`. File: `src/app/api/get/single-report/route.js`.
  - `GET /api/get/reports-by-domain` — aggregate reports by email domain. File: `src/app/api/get/reports-by-domain/route.js`.
  - `GET /api/admin/all-reports` — admin aggregation. File: `src/app/api/admin/all-reports/route.js`.

## Request flow (annotated)

Below is an annotated flow of a typical full submit. This is provided as a Mermaid flowchart and an ASCII fallback.

### Mermaid flowchart

```mermaid
flowchart TD
  subgraph FE[Front-end]
    A[User fills multi-step form]
    B[Client: Form2.jsx / Review.jsx]
  end

  subgraph API[Next.js API routes]
    C[/api/submit] --> D[reportService.getReport (calls external API)]
    C --> E[formservices.save* (save business/assessment/security)]
    E --> F[MongoDB (resumeSteps, documents)]
    D --> G[reportService.saveReport (persist final report)]
    G --> F
  end

  subgraph External[External Risk API]
    H[Risk-analysis / parse endpoints]
  end

  A --> B --> C
  C --> D --> H
  H --> D
  D --> G --> F
  C --> E --> F

  style FE fill:#f9f,stroke:#333,stroke-width:1px
  style API fill:#bbf,stroke:#333,stroke-width:1px
  style External fill:#ffd,stroke:#333,stroke-width:1px
  style F fill:#dfd,stroke:#333,stroke-width:1px
```

### ASCII annotated summary

1. Front-end (`Form2.jsx` and steps) collects user's answers.
2. On submit, client sends POST `/api/submit` with JSON payload (and optional base64-encoded file).
3. Server route `src/app/api/submit/route.js`:
   - Validates data + user (via `authMiddleware` when applicable).
   - Extracts/normalizes fields and any base64 file.
   - Calls `getReport` in `src/app/utils/services/reportService.js`, which sends payload to external risk API.
   - Saves intermediate documents through `formservices` (business/security/assessment models).
   - Persists final `report` via `saveReportService`.
4. External risk/parse service returns analysis; server stores results and returns response to front-end.
5. Front-end renders the report view (`Review.jsx`, `Report.jsx`).

## Where to add logging (concrete places)

Goal: add structured logs for request tracing, payload inspection (careful with PII), and external API call latency/failures.

Priority locations to add logs (file + reason):

- `src/app/api/submit/route.js` — key orchestration. Log: request uniqueId, step, trimmed payload sizes, start/end times, and external API call response status.
- `src/app/utils/services/reportService.js` — logs around external calls (request payload size, response status/code, latency, and error bodies).
- `src/app/utils/services/formservices.js` — log DB upserts and conflict/validation errors when saving partial docs.
- `src/app/utils/config/db.js` — log DB connection success/failure, reconnect attempts.
- `src/app/utils/middlewares/authMiddleware.js` — log auth failures and token decode errors (do not log full token in production).
- `src/app/api/parse-assessment/route.js` and `src/app/api/get/assessment-score/route.js` — log file save paths, file sizes, and parser responses.
- `src/app/api/*` top-level error handlers (if present) — ensure they log stack traces and correlation ids

Example small logging snippets (pick one approach):

1. Minimal: simple console logs (good for quick debugging)

```js
// inside src/app/api/submit/route.js
console.log("[submit] start", {
  uniqueId,
  userId: req.user?.id,
  size: JSON.stringify(body).length,
});
try {
  // ...call external
  console.log("[submit] external response", { status: resp.status });
} catch (err) {
  console.error("[submit] error", err?.message || err);
}
```

2. Structured logs with pino (recommended for production):

Install:

```powershell
npm install pino pino-pretty --save
```

Usage (example):

```js
// src/app/utils/logger.js
import pino from "pino";
const logger = pino({ level: process.env.LOG_LEVEL || "info" });
export default logger;

// then in routes
import logger from "../../utils/logger";
logger.info({ uniqueId, userId }, "submit:start");
```

3. Add correlation id (trace id) per request to connect logs across functions. If you run on Vercel or serverless, consider using a middleware that injects an X-Request-Id header and stores it on the request for all handlers.

## Example places to add `logger` calls (concrete lines to edit)

- `src/app/api/submit/route.js` — near the beginning of the handler, log request meta; before/after calling `reportService.getReport` log timings and responses.
- `src/app/utils/services/reportService.js` — wrap fetch/axios calls with try/catch and log the request body size, URL, response status, and any non-2xx response body.
- `src/app/utils/config/db.js` — on `mongoose.connect(...)` add `.then(() => logger.info('db connected'))` and `.catch(err => logger.error(err))`.

If you want, I can apply these logging snippets directly to the files above; tell me which approach you prefer (quick console logs vs pino structured logs) and I will patch the files.

## Suggested quick debugging checklist (contract + edge cases)

Contract (what to expect from the submit flow):

- Input: JSON payload from front-end, optionally with base64 file(s) for incidents.
- Output: JSON containing the saved report id and analysis from external API.
- Error modes: malformed payloads, DB failures, external API timeouts/500s, auth failures.

Edge cases to cover while adding logs:

- Missing or malformed uniqueId.
- Large base64 file payloads (size > 5–10 MB) — prefer multi-part upload.
- External service timeouts (add timeouts to axios and log elapsed time).
- Partial DB writes — ensure transactional intention where possible (or compensate and log).

## How to run / validate locally

1. Install dependencies (from repo root):

```powershell
npm install
```

2. Run locally (Next.js dev):

```powershell
npm run dev
```

3. Useful debug commands:

```powershell
# run eslint (if configured)
npm run lint

# check node for syntax errors by starting the dev server
npm run dev
```

## Quality gates & next steps

- Build: not executed here. Run `npm run build` locally to confirm.
- Lint/Typecheck: run `npm run lint` (project has `eslint.config.mjs`).
- Manual smoke test: submit a small sample payload to `/api/submit` and inspect logs.

If you'd like, I can:

- Patch in `src/app/utils/logger.js` and add pino-based logging and then wire it into `submit/route.js` and `reportService.js` (small change set).
- Add a request-id injection middleware and show how to surface it in logs.
- Open and summarize any specific route file line-by-line.

## Requirements checklist

- Produce an annotated diagram of the request flow: Done (Mermaid + ASCII) — `README.md`.
- Point out where to add logging or fix a bug and provide snippets: Done (logging locations + examples). If you want me to add those edits, tell me which logging approach; I can patch files.
- Provide all details in a README file: Done — this file.

---

If you want automated changes (add pino logger file + 2-3 instrumented edits), say "apply logging with pino" and I'll implement and run a quick smoke test.

# API Documentation

## Authentication

### 1. **User Login**

- **Endpoint:** `POST /api/auth/login`
- **Description:** Authenticate user and return JWT token.
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "token": "your_jwt_token_here"
  }
  ```

### 2. **Verify OTP**

- **Endpoint:** `POST /api/auth/verify-otp`
- **Description:** Verify OTP and authenticate user.
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "otp": "123456"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "token": "your_jwt_token_here"
  }
  ```

## User Data APIs

### 3. **Get User Data**

- **Endpoint:** `GET /api/user`
- **Description:** Get authenticated user's details.
- **Headers:**
  ```json
  {
    "Authorization": "Bearer your_jwt_token_here"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "user": {
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
  ```

## Business Data APIs

### 4. **Get Business Data**

- **Endpoint:** `GET /api/business`
- **Description:** Fetch all business-related data for the authenticated user.
- **Headers:**
  ```json
  {
    "Authorization": "Bearer your_jwt_token_here"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "userEmail": "user@example.com",
        "uniqueId": "wegwfhyhr24426676y4fdcfgt",
        "businessQuestions": { "name": "Anirudh", "companyName": "Test" },
        "assessmentData": { "assessmentType": "None", "assessmentScore": 0 },
        "securityQuestions": { "useMFA": "No", "remoteAccess": "Yes" }
      }
    ]
  }
  ```

### 5. **Get Current Step for Business**

- **Endpoint:** `GET /api/business/current-step`
- **Description:** Get the first business record where assessment or security data is missing.
- **Headers:**
  ```json
  {
    "Authorization": "Bearer your_jwt_token_here"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "userEmail": "user@example.com",
      "uniqueId": "abc789xyz000",
      "businessQuestions": { "name": "Suresh", "companyName": "Tech Ltd." },
      "assessmentData": { "assessmentType": "Basic", "assessmentScore": 50 },
      "securityQuestions": {},
      "currentStep": "Step 3 - Fill Security Data"
    }
  }
  ```

---

## Notes:

- Ensure to pass the `Authorization` header with a valid JWT token for protected endpoints.
- The **Get Current Step API** will return only the first business record that has missing fields.
