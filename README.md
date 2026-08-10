# Core Competency Test

A multi-part assessment application for evaluating core competencies across written expression, reading, teamwork, succession planning, problem-solving, oral communication, and basic numeracy.

## Project Structure

- `backend/`
  - Express.js server with MongoDB integration
  - API routes for saving answers and calculating totals
  - EJS page rendering for legacy or static routes
- `frontend/`
  - React + Vite app with Tailwind styling
  - React Router navigation for test sections and results
  - Browser-based API client for backend and prediction APIs
- `scoring_api/`
  - FastAPI service for scoring free-text written answers
  - Uses `rake_nltk`, `nltk`, and a pickle-based scoring model
- `suitablejobs_api/`
  - FastAPI service exposing a job suitability prediction endpoint
  - Uses a pre-trained model stored in `pipeline (1).pkl`
- `public/`
  - Static HTML, CSS, JS, and image assets used by the backend

## Dependencies

### Backend
- Node.js
- Express
- Mongoose
- body-parser
- cors
- method-override
- ejs-mate
- node-fetch

### Frontend
- React
- React Router DOM
- Vite
- Tailwind CSS
- html2pdf.js

### Python APIs
- FastAPI
- uvicorn
- scikit-learn
- pydantic
- nltk
- rake-nltk
- numpy

## Setup

### 1. Install Node.js dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Install Python dependencies

```bash
cd ../scoring_api
pip install -r requirements.txt

cd ../suitablejobs_api
pip install -r requirements.txt
```

### 3. Configure frontend environment

Create `frontend/.env` with the API base URLs used by the React app:

```env
VITE_API_BASE=http://localhost:5000
VITE_SUITABLEJOBS_API=http://localhost:8001
```

Update ports if you run the services on different ports.

### 4. Start MongoDB

Ensure MongoDB is running locally. The backend expects:

```text
mongodb://127.0.0.1:27017/subobj
```

## Run the services

### Start the backend server

```bash
cd backend
npm start
```

The backend server listens on `http://localhost:5000` and exposes routes for the test sections.

### Start the scoring API

From `scoring_api/`:

```bash
python main.py
```

or using uvicorn:

```bash
uvicorn app:app --host 0.0.0.0 --port 8000
```

### Start the suitable jobs API

From `suitablejobs_api/`:

```bash
uvicorn app:app --host 0.0.0.0 --port 8001
```

### Start the frontend app

From `frontend/`:

```bash
npm run dev
```

The React app will typically open at `http://localhost:5173` unless Vite chooses a different port.

## Key Endpoints

### Backend
- `POST /api/answers` — save and score written answers
- `GET /api/answers/writing-total` — total writing score
- `GET /api/answers/learning-total` — total learning score
- `GET /api/answers/digital-total` — total digital score
- `GET /api/answers/initiative-total` — total initiative score
- `POST /readings/submit-answer` — submit a reading answer
- `GET /readings/total-score/:userId` — get reading score total
- `POST /teams/submit-answer` — submit teamwork answers
- `GET /teams/total-score/:userId` — get teamwork score total
- `POST /plans/submit-answer` — submit succession planning answers
- `GET /plans/user-total-score/:userId` — get planning score total
- `POST /pssqs/submit-answer` — submit problem-solving style answers
- `GET /pssqs/total-score/:userId` — get problem-solving score total
- `POST /orals/submit-answer` — submit oral communication answers
- `GET /orals/total-oral/:userId` — get oral score total
- `POST /basics/submit-answer` — submit basic numeracy answers
- `GET /basics/total-score/:userId` — get basic numeracy score total

### Python APIs
- `POST /score_answer` — score free-text answers in `scoring_api`
- `POST /predict/` — return job suitability predictions in `suitablejobs_api`

## Notes

- The frontend relies on `VITE_API_BASE` and `VITE_SUITABLEJOBS_API` environment variables.
- The backend serves static assets and has legacy EJS view routes in `backend/views`.
- The scoring API model is loaded from `subjective_scoring_model(1).pkl`.
- The suitable jobs API model is loaded from `pipeline (1).pkl`.

## Recommended Improvements

- Add a root `.env.example` file for configuration values
- Add a project-level install and start script if multiple services should launch together
- Add tests for backend routes and API integrations

---

This README is intended to help launch and understand the current project layout quickly.