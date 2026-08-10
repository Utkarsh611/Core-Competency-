import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import McqQuestion from "../components/McqQuestion";
import { useUserId } from "../lib/useUserId";
import { submitReadingAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";
import readingQuestions from "../data/readingQuestions";

/** Part 5: Reading Comprehension — two passages, five scored MCQs each. */
export default function ReadingTestPage() {
  const userId = useUserId();

  const renderQuestion = (item, value, setValue) => {
    if (item.type === "passage") {
      return (
        <p className="text-sm italic text-brand-navy-light">
          No response needed here — continue when you're ready.
        </p>
      );
    }

    return <McqQuestion options={item.options} value={value} onChange={setValue} />;
  };

  const handleSubmit = (item, value) =>
    submitReadingAnswer({
      userId,
      questionId: item.id,
      selectedOption: value || "N/A",
    });

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <QuestionFlow
        items={readingQuestions}
        renderQuestion={renderQuestion}
        getInitialValue={() => ""}
        onSubmit={handleSubmit}
        sectionLabel={() => "Part 5: Reading Comprehension"}
        nextRoute={ROUTES.teamwork}
        finishLabel="Continue"
      />
    </div>
  );
}
