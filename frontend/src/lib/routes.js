export const ROUTES = {
  landing: "/",
  instructions: "/instructions",
  written: "/test/written",
  reading: "/test/reading",
  teamwork: "/test/teamwork",
  successionPlanning: "/test/succession-planning",
  problemSolving: "/test/problem-solving",
  oralCommunication: "/test/oral-communication",
  numeracy: "/test/numeracy",
  result: "/result",
};

export const NAV_PARTS = [
  { label: "Part 1-4: Written", path: ROUTES.written },
  { label: "Part 5: Reading", path: ROUTES.reading },
  { label: "Part 6: Teamwork Survey", path: ROUTES.teamwork },
  { label: "Part 7: Succession Planning", path: ROUTES.successionPlanning },
  { label: "Part 8: Problem-Solving Style", path: ROUTES.problemSolving },
  { label: "Part 9: Oral Communication", path: ROUTES.oralCommunication },
  { label: "Part 10: Basic Numeracy", path: ROUTES.numeracy },
  { label: "Result", path: ROUTES.result },
];
