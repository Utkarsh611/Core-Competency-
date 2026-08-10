import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import LikertQuestion from "../components/LikertQuestion";
import { useUserId } from "../lib/useUserId";
import { submitOralAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";
import oralQuestions from "../data/oralQuestions";

const LIKERT_OPTIONS = [
  "Never or Almost Never",
  "Generally Not True",
  "Somewhat True",
  "Generally True",
  "Always or almost Always",
];

export default function OralCommTestPage() {
  const userId = useUserId();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />

      <div className="mx-auto w-full max-w-3xl px-4 pt-8">
        <div className="rounded-2xl bg-brand-bg p-4 text-sm leading-relaxed text-brand-navy/90">
          <p className="mb-2 font-semibold text-brand-navy">
            Please read each item, and choose the response that best describes you:
          </p>
          <p>
            1. Never or almost never true of me
            <br />
            2. Generally not true of me
            <br />
            3. Somewhat true of me
            <br />
            4. Generally true of me
            <br />
            5. Always or almost always true of me
          </p>
        </div>
      </div>

      <QuestionFlow
        items={oralQuestions}
        sectionLabel={() => "Part 9: Oral Communication Strategy Inventory"}
        getInitialValue={() => ""}
        renderQuestion={(item, value, setValue) => (
          <LikertQuestion options={LIKERT_OPTIONS} value={value} onChange={setValue} />
        )}
        onSubmit={(item, value) =>
          submitOralAnswer({ userId, questionId: item.id, selectedOption: value })
        }
        nextRoute={ROUTES.numeracy}
        finishLabel="Continue"
      />
    </div>
  );
}
