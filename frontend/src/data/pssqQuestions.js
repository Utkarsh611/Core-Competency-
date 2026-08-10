// Part 8: Problem-Solving Style Questionnaire
//
// Transcribed verbatim from backend/views/Pssq8/pssq8.ejs, pages 1-20, in the
// exact original order. Each `id` (1-20) matches the legacy `questionId`
// (== currentPage + 1) that the EJS page posted to /pssqs/submit-answer, so
// scoring against the backend's fixed categoryMapping in routes/pssqs.js
// (Sensing: [4,5,10,16,19], Intuitive: [3,8,11,13,18], Feeling: [2,6,9,14,17],
// Thinking: [1,7,12,15,20]) still lines up exactly. Do not reorder.

const pssqQuestions = [
  { id: 1, prompt: "Most people think that I am objective and logical." },
  { id: 2, prompt: "Most people would say that I am emotional and rather motivating." },
  { id: 3, prompt: "Most people believe that I know the details of my job and do it very accurately." },
  { id: 4, prompt: "Most people agree that I am a complex and intellectual person." },
  { id: 5, prompt: "I tend to focus on immediate problems and let others worry about the distant future." },
  { id: 6, prompt: "I try to please others and need occasional praise myself." },
  { id: 7, prompt: "When I face a problem, I try to analyze all the facts and put them in systematic order." },
  { id: 8, prompt: "I'm more interested in long-range implications and am often bored with minor here and now." },
  { id: 9, prompt: "I'm usually more people oriented than task oriented." },
  { id: 10, prompt: "Before I put energy into a project, I want to know what's in it for me." },
  { id: 11, prompt: "I normally solve problems quickly without wasting a lot of time on details." },
  { id: 12, prompt: "When I have a job to do, I do it, even if others' feelings might get hurt in the process." },
  { id: 13, prompt: "I get bored with routine and prefer to deal with new and complicated challenges." },
  { id: 14, prompt: "I'm a pretty good judge as to how others feel about problems." },
  { id: 15, prompt: "I don't let problems upset me, no matter how difficult they are." },
  { id: 16, prompt: "I like to do things that I do well, but I'm not comfortable trying to learn new skills." },
  { id: 17, prompt: "I prefer harmony in a work group-otherwise efficiency suffers." },
  { id: 18, prompt: "I really enjoy solving new problems." },
  { id: 19, prompt: "I am a quick learner, but I don't like theoretical, futuristic concepts." },
  { id: 20, prompt: "When necessary, I have no trouble making tough, hard-nosed decisions." },
];

export default pssqQuestions;
