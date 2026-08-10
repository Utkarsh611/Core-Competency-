import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import LikertQuestion from "../components/LikertQuestion";
import pssqQuestions from "../data/pssqQuestions";
import { useUserId } from "../lib/useUserId";
import { submitPssqAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";

const LIKERT_OPTIONS = [
  "Strongly Agree",
  "Slightly Agree",
  "Not Sure",
  "Slightly Disagree",
  "Strongly Disagree",
];

export default function ProblemSolvingTestPage() {
  const userId = useUserId();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <QuestionFlow
        items={pssqQuestions}
        sectionLabel={() => "Part 8: Problem-Solving Style Questionnaire"}
        getInitialValue={() => ""}
        renderQuestion={(item, value, setValue) => (
          <LikertQuestion
            options={LIKERT_OPTIONS}
            value={value}
            onChange={setValue}
          />
        )}
        onSubmit={(item, value) =>
          submitPssqAnswer({
            userId,
            questionId: item.id,
            selectedOption: value,
          })
        }
        nextRoute={ROUTES.oralCommunication}
        finishLabel="Continue"
      />
    </div>
  );
}
