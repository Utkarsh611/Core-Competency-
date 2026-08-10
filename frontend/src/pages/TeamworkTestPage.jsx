import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import LikertQuestion from "../components/LikertQuestion";
import teamQuestions from "../data/teamQuestions";
import { useUserId } from "../lib/useUserId";
import { submitTeamAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";

const LIKERT_OPTIONS = [
  "Almost always",
  "Frequently",
  "Occasionally",
  "Seldom",
  "Almost never",
];

export default function TeamworkTestPage() {
  const userId = useUserId();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <QuestionFlow
        items={teamQuestions}
        sectionLabel={() => "Part 6: Teamwork Survey"}
        getInitialValue={() => ""}
        renderQuestion={(item, value, setValue) => (
          <LikertQuestion options={LIKERT_OPTIONS} value={value} onChange={setValue} />
        )}
        onSubmit={(item, value) =>
          submitTeamAnswer({ userId, questionId: item.id, selectedOption: value })
        }
        nextRoute={ROUTES.successionPlanning}
        finishLabel="Continue"
      />
    </div>
  );
}
