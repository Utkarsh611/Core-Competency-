import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import YesNoQuestion from "../components/YesNoQuestion";
import planQuestions from "../data/planQuestions";
import { useUserId } from "../lib/useUserId";
import { submitPlanAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";

export default function SuccessionPlanTestPage() {
  const userId = useUserId();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />

      <div className="mx-auto w-full max-w-3xl px-4 pt-8">
        <div className="rounded-2xl bg-white p-4 text-sm leading-relaxed text-brand-navy/90 shadow-sm ring-1 ring-black/5 sm:p-6">
          To determine how well your organization is currently handling
          succession planning, complete the following questionnaire. Read
          each item in the questionnaire, then click Yes or No.
        </div>
      </div>

      <QuestionFlow
        items={planQuestions}
        sectionLabel={() => "Part 7: Succession Planning Organization"}
        getInitialValue={() => ""}
        renderQuestion={(item, value, setValue) => (
          <YesNoQuestion value={value} onChange={setValue} />
        )}
        onSubmit={(item, value) =>
          submitPlanAnswer({ userId, questionId: item.id, selectedOption: value })
        }
        nextRoute={ROUTES.problemSolving}
        finishLabel="Continue"
      />
    </div>
  );
}
