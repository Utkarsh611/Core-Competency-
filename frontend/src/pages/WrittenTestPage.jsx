import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import FreeTextQuestion from "../components/FreeTextQuestion";
import { useUserId } from "../lib/useUserId";
import { submitWrittenAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";
import writtenQuestions from "../data/writtenQuestions";

/** Parts 1-4: Writing, Learning, Digital Engagement, Initiative and Innovation (free text). */
export default function WrittenTestPage() {
  const userId = useUserId();

  const handleSubmit = async (item, value) => {
    const answer = value.filter(Boolean).join(" ");
    await submitWrittenAnswer({ userId, questionId: item.id, answer });
  };

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <QuestionFlow
        items={writtenQuestions}
        renderQuestion={(item, value, setValue) => (
          <FreeTextQuestion value={value} onChange={setValue} multiline={item.multiline} />
        )}
        getInitialValue={() => [""]}
        onSubmit={handleSubmit}
        sectionLabel={(item) => item.section}
        nextRoute={ROUTES.reading}
        finishLabel="Continue"
      />
    </div>
  );
}
