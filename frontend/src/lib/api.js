const API_BASE = import.meta.env.VITE_API_BASE;
const SUITABLEJOBS_API = import.meta.env.VITE_SUITABLEJOBS_API;

async function postJSON(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

async function getText(path) {
  const res = await fetch(`${API_BASE}${path}`);
  return res.text();
}

// Parts 1-4 (free text, scored by scoring_api server-side)
export function submitWrittenAnswer({ userId, questionId, answer }) {
  return postJSON("/api/answers", { userId, questionId, answer });
}

export const writtenTotals = {
  writing: (userId) => getText(`/api/answers/writing-total?userId=${userId}`),
  learning: (userId) => getText(`/api/answers/learning-total?userId=${userId}`),
  digital: (userId) => getText(`/api/answers/digital-total?userId=${userId}`),
  initiative: (userId) => getText(`/api/answers/initiative-total?userId=${userId}`),
};

// Part 5 - Reading
export function submitReadingAnswer(payload) {
  return postJSON("/readings/submit-answer", payload);
}
export const readingTotal = (userId) => getText(`/readings/total-score/${userId}`);

// Part 6 - Teamwork
export function submitTeamAnswer(payload) {
  return postJSON("/teams/submit-answer", payload);
}
export const teamTotal = (userId) => getText(`/teams/total-score/${userId}`);

// Part 7 - Succession Planning
export function submitPlanAnswer(payload) {
  return postJSON("/plans/submit-answer", payload);
}
export const planTotal = (userId) => getText(`/plans/user-total-score/${userId}`);

// Part 8 - Problem-Solving Style
export function submitPssqAnswer(payload) {
  return postJSON("/pssqs/submit-answer", payload);
}
export const pssqTotal = (userId) => getText(`/pssqs/total-score/${userId}`);

// Part 9 - Oral Communication
export function submitOralAnswer(payload) {
  return postJSON("/orals/submit-answer", payload);
}
export const oralTotal = (userId) => getText(`/orals/total-oral/${userId}`);

// Part 10 - Basic Numeracy
export function submitBasicAnswer(payload) {
  return postJSON("/basics/submit-answer", payload);
}
export const basicTotal = (userId) => getText(`/basics/total-score/${userId}`);

// Result page: all 10 category totals for a user
export async function fetchAllTotals(userId) {
  const [
    writing,
    learning,
    digital,
    initiative,
    reading,
    teamwork,
    plan,
    pssq,
    oral,
    basic,
  ] = await Promise.all([
    writtenTotals.writing(userId),
    writtenTotals.learning(userId),
    writtenTotals.digital(userId),
    writtenTotals.initiative(userId),
    readingTotal(userId),
    teamTotal(userId),
    planTotal(userId),
    pssqTotal(userId),
    oralTotal(userId),
    basicTotal(userId),
  ]);

  return [
    { skill: "Writing Questions", score: Number(writing) || 0 },
    { skill: "Learning", score: Number(learning) || 0 },
    { skill: "Digital Engagement", score: Number(digital) || 0 },
    { skill: "Initiative and Innovation", score: Number(initiative) || 0 },
    { skill: "Reading", score: Number(reading) || 0 },
    { skill: "Teamwork Survey", score: Number(teamwork) || 0 },
    { skill: "Succession Planning Organization", score: Number(plan) || 0 },
    { skill: "Problem-Solving Style Questionnaire", score: Number(pssq) || 0 },
    { skill: "Oral Communication Strategy Inventory", score: Number(oral) || 0 },
    { skill: "Basic Numeracy Test", score: Number(basic) || 0 },
  ];
}

// Suitable jobs prediction (suitablejobs_api, called directly from the browser)
export async function predictSuitableJobs(features) {
  const res = await fetch(`${SUITABLEJOBS_API}/predict/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ features }),
  });
  const data = await res.json();
  return data.top_class_names;
}
