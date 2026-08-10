# Core Competency Test - Project Documentation

## Overview

This repository contains a full-stack competency assessment platform with:

- `frontend/`: React + Vite user interface for participants
- `backend/`: Express.js server, MongoDB persistence, and API route handling
- `scoring_api/`: FastAPI service that scores free-text written answers
- `suitablejobs_api/`: FastAPI service that generates job suitability predictions

The application is designed as a multi-part assessment covering written skills, reading comprehension, teamwork, succession planning, problem solving, oral communication, and basic numeracy.

---

## High-level Architecture

1. User opens the React frontend.
2. The frontend walks the user through 10 parts:
   - Part 1-4: Written response questions
   - Part 5: Reading comprehension
   - Part 6: Teamwork survey
   - Part 7: Succession planning questionnaire
   - Part 8: Problem-solving style
   - Part 9: Oral communication inventory
   - Part 10: Basic numeracy
3. Each answer is submitted immediately to the backend.
4. Written questions are additionally scored by the `scoring_api` service.
5. On the result page, total scores for every section are fetched from the backend.
6. The frontend sends those totals to the `suitablejobs_api` service for job prediction.
7. The user may download the final result list as a PDF.

---

## Frontend (`frontend/`)

### Key technologies

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- html2pdf.js

### Main application flow

- `src/main.jsx`: app entry point
- `src/App.jsx`: route definitions and main page routing
- `src/lib/routes.js`: route constants and navigation part labels
- `src/lib/api.js`: API client for backend and suitable jobs service
- `src/lib/useUserId.js`: generates and caches a UUID in `localStorage` for each user session

### Pages and flows

- `LandingPage.jsx`: start screen linking to Instructions
- `InstructionsPage.jsx`: guidance and button to begin the test
- `WrittenTestPage.jsx`: parts 1-4 free-text answer flow
- `ReadingTestPage.jsx`: reading comprehension multiple-choice flow
- `TeamworkTestPage.jsx`: part 6 Likert survey flow
- `SuccessionPlanTestPage.jsx`: yes/no flow for succession planning
- `ProblemSolvingTestPage.jsx`: part 8 Likert questionnaire flow
- `OralCommTestPage.jsx`: part 9 oral communication Likert flow
- `NumeracyTestPage.jsx`: part 10 MCQ flow with reference tables
- `ResultPage.jsx`: displays section totals and suitable job predictions

### Shared UI components

- `Header.jsx`: navigation and jump-to-part menu
- `QuestionFlow.jsx`: generic paginated question UI for all test pages
- `FreeTextQuestion.jsx`: text input support for written questions
- `McqQuestion.jsx`: multiple-choice radio-like buttons
- `LikertQuestion.jsx`: Likert-style option selection
- `YesNoQuestion.jsx`: yes/no selection UI
- `DataTable.jsx`: displays reference tables in numeracy section

### Data and questions

- `src/data/`: question definitions and answer keys used by the frontend
- Written questions are loaded from `writtenQuestions.js`
- Reading/Teamwork/Plan/Pssq/Oral/Basic question files store the prompts and answers used by the frontend

### Frontend API usage

`src/lib/api.js` defines requests for every backend service call.

- Uses `VITE_API_BASE` for the backend base URL
- Uses `VITE_SUITABLEJOBS_API` for the model prediction service URL
- Sends answer payloads to backend routes like `/readings/submit-answer`
- Fetches totals from backend routes like `/teams/total-score/:userId`
- Uses `fetchAllTotals(userId)` on the result page to gather all scores in parallel
- Sends computed scores to `/predict/` in `suitablejobs_api`

---

## Backend (`backend/`)

### Main server

- `backend/server.js`: Express app entry point
- Uses `cors`, `body-parser`, `method-override`, `ejs-mate`, and `path`
- Connects to MongoDB at `mongodb://127.0.0.1:27017/subobj`
- Serves static files from `../public`
- Registers routes for answers, readings, teams, plans, pssqs, orals, and basics
- Provides several EJS view routes for legacy pages

### Routes

- `backend/routes/answers.js`
  - `POST /api/answers`: receives written answers and forwards them to `scoring_api`
  - `GET /api/answers/writing-total` / `learning-total` / `digital-total` / `initiative-total`

- `backend/routes/readings.js`
  - `POST /readings/submit-answer`
  - `GET /readings/total-score/:userId`

- `backend/routes/teams.js`
  - `POST /teams/submit-answer`
  - `GET /teams/total-score/:userId`

- `backend/routes/plans.js`
  - `POST /plans/submit-answer`
  - `GET /plans/user-total-score/:userId`

- `backend/routes/pssqs.js`
  - `POST /pssqs/submit-answer`
  - `GET /pssqs/total-score/:userId`

- `backend/routes/orals.js`
  - `POST /orals/submit-answer`
  - `GET /orals/total-oral/:userId`

- `backend/routes/basics.js`
  - `POST /basics/submit-answer`
  - `GET /basics/total-score/:userId`

### Data models

- `Answer.js`: free-text written answers persisted with score
- `Reading.js`: reading responses, correctness, and score
- `Basic.js`: basic numeracy responses, correctness, and score
- `Plan.js`: succession planning responses and score
- `Pssq.js`: problem-solving answers with category mapping
- `Oral.js`: oral communication responses and score
- `Team.js`: teamwork responses with category mapping

### Written answer scoring flow

1. Frontend submits written answer to backend `POST /api/answers`
2. Backend route calls `scoring_api` at `http://127.0.0.1:8000/score_answer`
3. The scoring response includes a numeric score
4. Backend saves the answer with `questionId`, `answer`, `score`, and `userId`

---

## Scoring API (`scoring_api/`)

### Purpose

This service receives free-text answers and returns a computed score.

### Main files

- `app.py`: FastAPI app with `/score_answer`
- `main.py`: `uvicorn` launcher for the scoring service
- `util.py`: scoring utilities and model loader
- `subjective_scoring_model(1).pkl`: stored model data
- `requirements.txt`: Python dependency list

### Scoring logic

- Uses `Rake` from `rake_nltk` to extract keywords from the answer
- Lemmatizes keywords and compares against preloaded keyword weights
- Uses synonyms from WordNet for expanded matching
- Returns a numeric score capped at 10

### Endpoint

- `POST /score_answer`
  - Request: `{ "answer": "..." }`
  - Response: `{ "score": <float> }`

---

## Suitable Jobs API (`suitablejobs_api/`)

### Purpose

This service receives a vector of total scores and returns predicted job suitability labels.

### Main files

- `app.py`: model loader helper
- `main.py`: FastAPI app with `/predict/`
- `pipeline (1).pkl`: saved prediction model
- `requirements.txt`

### Prediction flow

- The frontend sends an array of 10 numeric scores from every test section
- The service converts those scores into a NumPy array and feeds them to the loaded model
- It returns a list of class names predicted by the model

### Endpoint

- `POST /predict/`
  - Request: `{ "features": [<score1>, <score2>, ...] }`
  - Response: `{ "top_class_names": [...] }`

---

## Data Flow Summary

### Full user journey

1. User opens `frontend/` in browser
2. User starts at Landing -> Instructions -> Written test
3. Each question is submitted immediately after answer entry
4. Backend stores responses in MongoDB
5. Written answers are scored by a separate Python scoring service
6. After the last section, result page fetches totals from backend
7. Result page sends totals to prediction API
8. Prediction results are displayed and downloadable as PDF

### Request/response chain

- Frontend `POST` → Backend route → MongoDB save
- For written responses: Backend route → Scoring API → Backend save
- Result page: Frontend `GET` totals from multiple backend routes → `POST` totals to suitable jobs API

---

## Setup and Run Instructions

### Install Node dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### Install Python dependencies

```bash
cd scoring_api
pip install -r requirements.txt

cd ../suitablejobs_api
pip install -r requirements.txt
```

### Configure frontend environment

Create `frontend/.env` with:

```env
VITE_API_BASE=http://localhost:5000
VITE_SUITABLEJOBS_API=http://localhost:8001
```

### Start services

1. Start MongoDB locally
2. Start backend server

```bash
cd backend
npm start
```

3. Start scoring API

```bash
cd ../scoring_api
uvicorn app:app --host 0.0.0.0 --port 8000
```

4. Start suitable jobs API

```bash
cd ../suitablejobs_api
uvicorn app:app --host 0.0.0.0 --port 8001
```

5. Start frontend

```bash
cd ../frontend
npm run dev
```

---

## Important Notes

- `useUserId()` stores a UUID in browser `localStorage` to identify each user session.
- The frontend depends on environment variables for API URLs (`VITE_API_BASE`, `VITE_SUITABLEJOBS_API`).
- The backend uses MongoDB database `subobj`.
- The scoring API model file is `subjective_scoring_model(1).pkl`.
- The suitable jobs API model file is `pipeline (1).pkl`.
- Some backend routes and views appear to be legacy or static support for older public pages.

---

## Possible improvements

- Add a shared `.env.example` at the root
- Add a root-level `README.md` summary and direct links to service docs
- Add error handling and validation when frontend calls backend routes
- Add tests for backend routes and API integrations
- Standardize service ports and use a single `docker-compose` or `npm` script for multi-service startup
