import { Link } from "react-router-dom";
import { ROUTES } from "../lib/routes";

const GUIDELINES = [
  "The test has 10 parts covering written, reading, teamwork, planning, problem-solving, oral communication, and numeracy skills.",
  "Answer every part in order — your progress within a part is saved as you click Next, but you can't skip ahead to a later part.",
  "Follow the specific requirements mentioned for each part, and make sure your responses are clear and thorough.",
  "Once you finish the final part, you'll see your results immediately — there's no separate submit step.",
];

export default function InstructionsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-8 px-4 py-10 sm:px-6 sm:py-16">
      <div className="w-full rounded-3xl border-2 border-brand-surface bg-white p-6 shadow-sm sm:p-8 lg:p-12">
        <h2 className="mb-6 text-center text-2xl font-bold text-brand-navy sm:text-3xl">
          Instructions
        </h2>
        <ul className="flex flex-col gap-4 text-left">
          {GUIDELINES.map((guideline, i) => (
            <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-brand-navy/90 sm:text-lg">
              <span
                aria-hidden="true"
                className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal/10 text-sm font-semibold text-brand-teal"
              >
                {i + 1}
              </span>
              <span>{guideline}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        to={ROUTES.written}
        className="w-full max-w-xs rounded-full border-4 border-white bg-brand-teal px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-brand-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 sm:px-10 sm:py-4 sm:text-xl"
      >
        Continue
      </Link>
    </div>
  );
}
