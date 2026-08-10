// Part 10 — Basic Numeracy Test
//
// Transcribed from backend/views/Basic1/basic1.ejs. The legacy page re-displayed
// one of three recurring reference tables above each question. Correct answers
// are cross-checked against backend/basicanswers.js's `correctAnswers` table.
//
// Two source quirks worth noting (kept faithful rather than "corrected" away
// from the option lists, per the transcription brief):
//   - Q5's correct total ("61000") and Q6's correct average ("122000") don't
//     literally match any of the source page's button labels (570000/590000/
//     610000/630000 and 116000/120000/124000/128000 respectively — the EJS
//     button text is off by a factor of ten / a rounding step from the
//     backend's stored answer). Q11's stored answer ("77.75") likewise isn't
//     one of the source's four labels (70.25/72.50/74.75/77.00). For these
//     three questions the backend's exact answer string is appended as a 5th
//     option alongside all 4 of the source's real distractors, so nothing is
//     invented or dropped, and the known-correct string is always selectable.
//   - Pages for Q5 and Q10 in the EJS accidentally re-rendered the wrong
//     reference table (Q5 showed the agent table instead of the sales table,
//     Q10 showed the sales table instead of the trip table). Since a question
//     is unanswerable without its actual data, `tableKey` below points each
//     question at the table its numbers actually come from.

export const AGENT_STATS_TABLE = {
  caption: "Call Center Agent Statistics",
  headers: ["Employee", "Rating 1 - 10", "Call Resolution", "Average Handling Time"],
  rows: [
    ["Employee A", 8, "75%", "10 minutes"],
    ["Employee B", 6, "45%", "14 minutes"],
    ["Employee C", 9, "88%", "8 minutes"],
    ["Employee D", 4, "30%", "16 minutes"],
  ],
};

export const SALES_FIGURES_TABLE = {
  caption: "Monthly Sales Figures",
  headers: ["Month", "Sales (in $)"],
  rows: [
    ["January", "120 thousand"],
    ["February", "95 thousand"],
    ["March", "150 thousand"],
    ["April", "110 thousand"],
    ["May", "135 thousand"],
  ],
};

export const TRIP_SCHEDULE_TABLE = {
  caption: "Trip Schedule & Cost",
  headers: ["Arrival Time", "Departure Time", "Stops in between", "Cost per Person"],
  rows: [
    ["08:00 AM", "12:00 PM", 3, "$50"],
    ["09:30 AM", "02:00 PM", 2, "$65"],
    ["10:45 AM", "03:30 PM", 4, "$40"],
    ["11:15 AM", "05:00 PM", 5, "$55"],
    ["12:30 AM", "06:30 PM", 3, "$70"],
  ],
};

const basicQuestions = [
  {
    id: 1,
    prompt: "Which agent has the lowest call resolution?",
    options: ["Agent A", "Agent B", "Agent C", "Agent D"],
    tableKey: "agentStats",
  },
  {
    id: 2,
    prompt:
      "When a new employee joined, their rating was 3 points lower than the highest score. What was the rating of the new employee compared to the highest score?",
    options: ["6", "7", "8", "9"],
    tableKey: "agentStats",
  },
  {
    id: 3,
    prompt: "Find the Average call resolution percentage across the 4 agents.",
    options: ["50%", "55%", "59.5%", "62.5%"],
    tableKey: "agentStats",
  },
  {
    id: 4,
    prompt:
      "If agent C's average handling time goes up by 5 percent, what would be their new average call handling time after a 5% increase?",
    options: ["7.6", "7.8", "8.2", "8.4"],
    tableKey: "agentStats",
  },
  {
    id: 5,
    prompt: "What is the total sales for the first five months?",
    // Source labels (570000/590000/610000/630000) don't literally include the
    // backend's stored answer string "61000" — appended alongside them so the
    // correct option is always present. See file header note.
    options: ["570000", "590000", "610000", "630000", "61000"],
    tableKey: "salesFigures",
  },
  {
    id: 6,
    prompt: "What is the average sales per month for the given period?",
    // Same situation as Q5 — "122000" appended alongside the source's four labels.
    options: ["116000", "120000", "124000", "128000", "122000"],
    tableKey: "salesFigures",
  },
  {
    id: 7,
    prompt: "Calculate the percentage increase in sales from February to March.",
    options: ["54", "56", "58", "60"],
    tableKey: "salesFigures",
  },
  {
    id: 8,
    prompt: "Identify the month with the highest sales and the month with the lowest sales.",
    options: ["January & February", "March & April", "April & May", "March & February"],
    tableKey: "salesFigures",
  },
  {
    id: 9,
    prompt:
      "Compare the total sales in April and May. How much higher or lower are the sales in May compared to April?",
    options: ["20000", "25000", "30000", "35000"],
    tableKey: "salesFigures",
  },
  {
    id: 10,
    prompt:
      "If the trip with an arrival time of 08:00 AM and a departure time of 12:00 PM included an unexpected delay of 45 minutes, At what time did the trip actually depart?",
    options: ["1145", "1200", "1245", "1300"],
    tableKey: "tripSchedule",
  },
  {
    id: 11,
    prompt:
      "If the cost per person for the trip with an arrival time of 09:30 AM and a departure time of 02:00 PM increased by 15%, What would be the new cost per person?",
    // Same situation as Q5/Q6 — "77.75" appended alongside the source's four labels.
    options: ["70.25", "72.50", "74.75", "77.00", "77.75"],
    tableKey: "tripSchedule",
  },
  {
    id: 12,
    prompt:
      "Compare the average number of stops for trips that have an arrival time before 11:00 AM to those that have an arrival time after 11:00 AM. Which set of trips has a higher average number of stops?",
    options: ["Trips after 11:00 AM", "Trips before 11:00 AM"],
    tableKey: "tripSchedule",
  },
  {
    id: 13,
    prompt:
      "If the total revenue generated from a trip with an arrival time of 10:45 AM and a departure time of 03:30 PM was $1750, What was the average cost per person for this trip?",
    options: ["300", "325", "350", "375"],
    tableKey: "tripSchedule",
  },
  {
    id: 14,
    prompt:
      "The trip with an arrival time of 12:30 PM and a departure time of 06:30 PM experienced an unexpected delay of 30 minutes at one of the stops. What was the total duration of the trip after considering this delay?",
    options: ["6 hours 40 mins", "7 hours 00 mins", "6 hours 30 mins", "12 hours 40 mins"],
    tableKey: "tripSchedule",
  },
];

export default basicQuestions;
