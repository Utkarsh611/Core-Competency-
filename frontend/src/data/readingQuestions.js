// Part 5: Reading Comprehension
//
// Transcribed from backend/views/publicR/index.ejs. The legacy page tracked a
// single incrementing `currentQuestion` counter (starting at 1) across every
// page in the file, and posted `questionId = currentQuestion` on each "Next"
// click. That counter is preserved here as each item's `id` so scoring against
// the backend's answersR.js correct-answer table (which has entries for ids
// 2-6 and 8-12, but NOT 1 or 7) still lines up exactly:
//
//   id 1      -> passage 1 intro page (no scored question)
//   id 2-6    -> 5 questions about passage 1 ("consciousness")
//   id 7      -> passage 2 intro page (no scored question)
//   id 8-12   -> 5 questions about passage 2 ("Einstein's relativity")

const CONSCIOUSNESS_PASSAGE =
  "The concept of consciousness has long intrigued philosophers, psychologists, and neuroscientists alike. While its exact nature remains elusive, researchers have made significant strides in understanding the neural basis of consciousness. Studies using advanced imaging techniques have revealed intricate networks of brain regions involved in various aspects of consciousness, such as perception, attention, and self-awareness. Despite these advancements, the philosophical question of how subjective experience arises from physical processes continues to provoke debate and exploration in both scientific and philosophical circles.";

const RELATIVITY_PASSAGE =
  "The theory of relativity, developed by Albert Einstein in the early 20th century, revolutionized our understanding of space, time, and gravity. Einstein's groundbreaking work introduced two key theories: special relativity and general relativity. Special relativity describes the relationship between space and time for objects moving at constant speeds in straight lines, while general relativity extends this concept to include acceleration and gravity. Einstein's equations have been confirmed through numerous experiments and observations, solidifying his place as one of the greatest scientific minds in history.";

const readingQuestions = [
  {
    id: 1,
    type: "passage",
    passage: CONSCIOUSNESS_PASSAGE,
    prompt: "Read the passage below, then click Next to continue to the questions.",
  },
  {
    id: 2,
    type: "question",
    passage: CONSCIOUSNESS_PASSAGE,
    prompt: "What is the primary focus of the paragraph?",
    options: [
      { value: "a", label: "The history of consciousness" },
      { value: "b", label: "The philosophical debate surrounding consciousness" },
      { value: "c", label: "The neural basis of consciousness" },
      { value: "d", label: "The mystery of subjective experience" },
    ],
  },
  {
    id: 3,
    type: "question",
    passage: CONSCIOUSNESS_PASSAGE,
    prompt: "What have studies using advanced imaging techniques revealed about consciousness?",
    options: [
      { value: "a", label: "The location of consciousness within the brain" },
      { value: "b", label: "The complexity of brain networks involved in consciousness" },
      { value: "c", label: "The genetic basis of consciousness" },
      { value: "d", label: "The role of consciousness in decision-making" },
    ],
  },
  {
    id: 4,
    type: "question",
    passage: CONSCIOUSNESS_PASSAGE,
    prompt: "Which term best describes the ongoing debate about consciousness mentioned in the paragraph?",
    options: [
      { value: "a", label: "Resolution" },
      { value: "b", label: "Collaboration" },
      { value: "c", label: "Provocation" },
      { value: "d", label: "Elucidation" },
    ],
  },
  {
    id: 5,
    type: "question",
    passage: CONSCIOUSNESS_PASSAGE,
    prompt: "According to the paragraph, what continues to puzzle researchers about consciousness?",
    options: [
      { value: "a", label: "Its historical origins" },
      { value: "b", label: "Its connection to emotions" },
      { value: "c", label: "Its relationship to physical processes" },
      { value: "d", label: "Its influence on behavior" },
    ],
  },
  {
    id: 6,
    type: "question",
    passage: CONSCIOUSNESS_PASSAGE,
    prompt: "How does the paragraph characterize the exploration of consciousness?",
    options: [
      { value: "a", label: "As a settled matter" },
      { value: "b", label: "As a philosophical endeavor only" },
      { value: "c", label: "As a subject of ongoing investigation" },
      { value: "d", label: "As unrelated to neuroscience" },
    ],
  },
  {
    id: 7,
    type: "passage",
    passage: RELATIVITY_PASSAGE,
    prompt: "Read the passage below, then click Next to continue to the questions.",
  },
  {
    id: 8,
    type: "question",
    passage: RELATIVITY_PASSAGE,
    prompt: "What is the main focus of Einstein's theory of relativity?",
    options: [
      { value: "a", label: "Space and time" },
      { value: "b", label: "Electromagnetism" },
      { value: "c", label: "Quantum mechanics" },
      { value: "d", label: "Thermodynamics" },
    ],
  },
  {
    id: 9,
    type: "question",
    passage: RELATIVITY_PASSAGE,
    prompt: "Which theory of relativity deals with the effects of acceleration and gravity?",
    options: [
      { value: "a", label: "Special relativity" },
      { value: "b", label: "General relativity" },
      { value: "c", label: "Quantum relativity" },
      { value: "d", label: "Newtonian relativity" },
    ],
  },
  {
    id: 10,
    type: "question",
    passage: RELATIVITY_PASSAGE,
    prompt: "What distinguishes general relativity from special relativity?",
    options: [
      { value: "a", label: "General relativity includes the effects of gravity" },
      { value: "b", label: "Special relativity only applies to objects at rest" },
      { value: "c", label: "General relativity deals with high-speed particles" },
      { value: "d", label: "Special relativity ignores the curvature of space-time" },
    ],
  },
  {
    id: 11,
    type: "question",
    passage: RELATIVITY_PASSAGE,
    prompt: "How have Einstein's equations been validated?",
    options: [
      { value: "a", label: "Through theoretical simulations" },
      { value: "b", label: "By experimental observations" },
      { value: "c", label: "By philosophical arguments" },
      { value: "d", label: "By mathematical conjectures" },
    ],
  },
  {
    id: 12,
    type: "question",
    passage: RELATIVITY_PASSAGE,
    prompt: "Which of the following best characterizes Einstein's contributions to science?",
    options: [
      { value: "a", label: "Incremental advancements" },
      { value: "b", label: "Revolutionary breakthroughs" },
      { value: "c", label: "Misguided theories" },
      { value: "d", label: "Historical inaccuracies" },
    ],
  },
];

export default readingQuestions;
