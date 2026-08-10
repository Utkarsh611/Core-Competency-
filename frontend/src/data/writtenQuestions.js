// Parts 1-4: the "Written" test.
//
// Transcribed from public/index.html (pages 1-38, one <div class="container">
// per page). The legacy app posted `questionId = currentPage` (1-38) on every
// "Next" click, and backend/routes/answers.js buckets scoring by that exact
// range: 1-11 Part 1 (Writing), 12-18 Part 2 (Learning), 19-28 Part 3
// (Digital Engagement), 29-38 Part 4 (Initiative and Innovation). So each
// item's `id` below is that original page number, with no gaps or reordering,
// even where a page had no real input of its own in the legacy markup
// (pages 2, 8, 12) — those just submit an empty answer, same as before.
//
// Two prompts spanned two pages in the original and are folded together here
// so the reference text is visible on the page with the actual input:
//   - Q2 "Draft a summary..." — page 2 showed the reading passage only, page 3
//     had the "Summary:" input. The passage is folded into id 3 (and id 2
//     keeps the passage too, since it's the page that originally displayed it).
//   - Q6 "Edit a provided paragraph..." — page 7 showed the paragraph with an
//     "Edit" button, page 8 re-displayed the same paragraph with no heading of
//     its own. Page 8 had no distinct prompt text in the source, so its prompt
//     is inferred as a continuation of Q6 (noted for review).

const PART_1 = "Part 1: Writing Questions";
const PART_2 = "Part 2: Learning Questions";
const PART_3 = "Part 3: Digital Engagement";
const PART_4 = "Part 4: Initiative and Innovation";

const MINDFULNESS_PASSAGE =
  "Mindfulness meditation, rooted in ancient Buddhist practices, has gained widespread popularity in recent years for its numerous benefits to mental and physical health. Research suggests that regular mindfulness practice can reduce stress, anxiety, and depression, while also improving focus, memory, and overall well-being. By cultivating present-moment awareness and non-judgmental acceptance, individuals can develop greater resilience to life's challenges and enhance their quality of life. Moreover, mindfulness techniques are increasingly being incorporated into therapy, education, and workplace wellness programs, highlighting their versatility and effectiveness in diverse settings.";

const FLEXIBLE_HOURS_PARAGRAPH =
  "Flexible work hours initiative can be very beneficial for employees. It helps in improving their work-life balance and overall job satisfaction. By allowing employees to choose their start and end times within a specified window, they can work during their most productive hours. This can lead to increased productivity and morale. However, it may also pose coordination challenges and requires clear communication and accountability mechanisms. To ensure its effectiveness, the company should establish guidelines and expectations, use technology for remote collaboration, and regularly evaluate the program to make necessary adjustments.";

const LEARNING_SCENARIOS_PASSAGE =
  "Problem Scenario 1: Need to Improve Project Management Skills Learning Resources. Problem Scenario 2: Need to Enhance Data Analysis Skills Learning Resources.";

const writtenQuestions = [
  // ---- Part 1: Writing Questions (pages 1-11) ----
  {
    id: 1,
    section: PART_1,
    prompt: "1. Write a response to a customer complaint received via email",
    multiline: true,
  },
  {
    id: 2,
    section: PART_1,
    prompt: "2. Draft a summary of the provided reading text.",
    passage: MINDFULNESS_PASSAGE,
    multiline: true,
  },
  {
    id: 3,
    section: PART_1,
    prompt: "2. Draft a summary of the provided reading text. Summary:",
    passage: MINDFULNESS_PASSAGE,
    multiline: true,
  },
  {
    id: 4,
    section: PART_1,
    prompt: "3. Compose an argument supporting or opposing a position stated in a scenario.",
    multiline: true,
  },
  {
    id: 5,
    section: PART_1,
    prompt: "4. Write a project update email to a team.",
    multiline: true,
  },
  {
    id: 6,
    section: PART_1,
    prompt: "5. Create a short proposal for a new workplace initiative.",
    passage: "1. Flexible Work Hours Initiative Proposal:",
    multiline: true,
  },
  {
    id: 7,
    section: PART_1,
    prompt: "6. Edit a provided paragraph for clarity and grammar.",
    passage: FLEXIBLE_HOURS_PARAGRAPH,
    multiline: true,
  },
  {
    id: 8,
    // No heading/prompt of its own in the source (just the same paragraph
    // re-displayed with no <h2>/<h6> and no input) — treated as the
    // continuation of Q6 above. Flagged for review.
    section: PART_1,
    prompt: "6. Edit a provided paragraph for clarity and grammar.",
    passage: FLEXIBLE_HOURS_PARAGRAPH,
    multiline: true,
  },
  {
    id: 9,
    section: PART_1,
    prompt: "7. Develop a persuasive closing paragraph for a sales pitch.",
    multiline: true,
  },
  {
    id: 10,
    section: PART_1,
    prompt: "8. Construct a memo announcing a team restructuring.",
    multiline: true,
  },
  {
    id: 11,
    section: PART_1,
    prompt: "9. Explain the steps of a complex process relevant to the job.",
    multiline: true,
  },

  // ---- Part 2: Learning Questions (pages 12-18) ----
  {
    id: 12,
    // Context-only page in the source (two problem scenarios, no input) —
    // still included so ids line up; submits an empty answer, same as before.
    section: PART_2,
    prompt: "1. Given a problem scenario, identify the learning resources you would use to solve it.",
    passage: LEARNING_SCENARIOS_PASSAGE,
    multiline: true,
  },
  {
    id: 13,
    section: PART_2,
    prompt: "Problem Scenario 1 : Need to Improve Project Management Skills Learning Resources",
    multiline: true,
  },
  {
    id: 14,
    section: PART_2,
    prompt: "Problem Scenario 2 : Need to Enhance Data Analysis Skills Learning Resources",
    multiline: true,
  },
  {
    id: 15,
    section: PART_2,
    prompt: "2. List the steps you would take to train someone in your job role.",
    multiline: true,
  },
  {
    id: 16,
    section: PART_2,
    prompt: "3. Describe a project you completed that required rapid learning.",
    multiline: true,
  },
  {
    id: 17,
    section: PART_2,
    prompt: "4. Create a learning plan for a new team member.",
    multiline: true,
  },
  {
    id: 18,
    section: PART_2,
    prompt: "5. Discuss how continuous learning can be integrated into daily work routines.",
    multiline: true,
  },

  // ---- Part 3: Digital Engagement (pages 19-28) ----
  {
    id: 19,
    section: PART_3,
    prompt: "1. How frequently do you use digital tools to complete your work tasks?",
    multiline: false,
  },
  {
    id: 20,
    section: PART_3,
    prompt: "2. On a scale of 1-10, how comfortable do you feel using new technology platforms at work?",
    multiline: false,
  },
  {
    id: 21,
    section: PART_3,
    prompt: "3. Do you feel you have sufficient training to use our digital systems effectively?",
    multiline: false,
  },
  {
    id: 22,
    section: PART_3,
    prompt: "4. What digital tools do you think could enhance your productivity at work?",
    multiline: false,
  },
  {
    id: 23,
    section: PART_3,
    prompt: "5. How often do you seek help for technical issues from our IT support team?",
    multiline: false,
  },
  {
    id: 24,
    section: PART_3,
    prompt: "6. Can you describe a recent situation where you successfully solved a problem using digital tools?",
    multiline: false,
  },
  {
    id: 25,
    section: PART_3,
    prompt: "7. In terms of digital tools and platforms, what additional skills would you like to acquire?",
    multiline: false,
  },
  {
    id: 26,
    // Verbatim duplicate of Q7's wording in the source.
    section: PART_3,
    prompt: "8. In terms of digital tools and platforms, what additional skills would you like to acquire?",
    multiline: false,
  },
  {
    id: 27,
    // Verbatim duplicate of Q7/Q8's wording in the source.
    section: PART_3,
    prompt: "9. In terms of digital tools and platforms, what additional skills would you like to acquire?",
    multiline: false,
  },
  {
    id: 28,
    section: PART_3,
    prompt: "10. Rate your ability to navigate our company's digital resources when working remotely.",
    multiline: false,
  },

  // ---- Part 4: Initiative and Innovation (pages 29-38) ----
  {
    id: 29,
    section: PART_4,
    prompt:
      "1. How do you stay updated with the latest trends and developments in your industry to foster innovation in your work?",
    multiline: false,
  },
  {
    id: 30,
    section: PART_4,
    prompt:
      "2. Can you provide an example of a time when you introduced a new idea or process that significantly improved efficiency or productivity in your previous role?",
    multiline: false,
  },
  {
    id: 31,
    section: PART_4,
    prompt:
      "3. How do you approach problem-solving and generate innovative solutions when faced with challenges in the workplace?",
    multiline: false,
  },
  {
    id: 32,
    section: PART_4,
    prompt: "4. What strategies do you employ to encourage creativity and innovation within a team environment?",
    multiline: false,
  },
  {
    id: 33,
    section: PART_4,
    prompt:
      "5. Can you describe a project where you took a creative approach to achieve a desired outcome, even when faced with limited resources or constraints?",
    multiline: false,
  },
  {
    id: 34,
    section: PART_4,
    prompt:
      "6. How do you balance the need for innovation with the practical requirements of meeting deadlines and achieving goals in a job setting?",
    multiline: false,
  },
  {
    id: 35,
    section: PART_4,
    prompt:
      "7. Have you ever taken the initiative to implement a new technology or tool to streamline processes or enhance performance in your role?",
    multiline: false,
  },
  {
    id: 36,
    section: PART_4,
    prompt:
      "8. How do you solicit feedback from colleagues or stakeholders to continuously improve and innovate in your work?",
    multiline: false,
  },
  {
    id: 37,
    section: PART_4,
    prompt:
      "9. Can you discuss a time when you successfully adapted to changes in your industry or job role by embracing innovative practices or techniques?",
    multiline: false,
  },
  {
    id: 38,
    section: PART_4,
    prompt:
      "10. What steps do you take to foster a culture of innovation within your own professional development journey, and how do you integrate new ideas into your skill set?",
    multiline: false,
  },
];

export default writtenQuestions;
