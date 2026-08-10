import Header from "../components/Header";
import QuestionFlow from "../components/QuestionFlow";
import McqQuestion from "../components/McqQuestion";
import DataTable from "../components/DataTable";
import { useUserId } from "../lib/useUserId";
import { submitBasicAnswer } from "../lib/api";
import { ROUTES } from "../lib/routes";
import basicQuestions, {
  AGENT_STATS_TABLE,
  SALES_FIGURES_TABLE,
  TRIP_SCHEDULE_TABLE,
} from "../data/basicQuestions";

const TABLES = {l
  agentStats: <DataTable {...AGENT_STATS_TABLE} />,
  salesFigures: <DataTable {...SALES_FIGURES_TABLE} />,
  tripSchedule: <DataTable {...TRIP_SCHEDULE_TABLE} />,
};

/** Part 10: Basic Numeracy Test — 14 MCQs, each paired with one of 3 reference tables. */
export default function NumeracyTestPage() {
  const userId = useUserId();

  const items = basicQuestions.map((q) => ({
    ...q,
    table: TABLES[q.tableKey],
  }));

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header />
      <QuestionFlow
        items={items}
        renderQuestion={(item, value, setValue) => (
          <McqQuestion options={item.options} value={value} onChange={setValue} />
        )}
        getInitialValue={() => ""}
        onSubmit={(item, value) =>
          submitBasicAnswer({ userId, questionId: item.id, selectedOption: value })
        }
        sectionLabel={() => "Part 10: Basic Numeracy Test"}
        nextRoute={ROUTES.result}
        finishLabel="View Results"
      />
    </div>
  );
}
