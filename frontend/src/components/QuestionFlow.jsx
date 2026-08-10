import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Generic paginated question pager shared by every test part.
 * `items` must each have a unique `id`. `renderQuestion` renders only the
 * answer-input portion; passage/prompt display is handled here so every
 * part looks consistent.
 */
export default function QuestionFlow({
  items,
  renderQuestion,
  getInitialValue = () => "",
  onSubmit,
  sectionLabel,
  nextRoute,
  finishLabel = "Finish",
}) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const item = items[index];
  const value = answers[item.id] ?? getInitialValue(item);
  const isLast = index === items.length - 1;
  const progress = ((index + 1) / items.length) * 100;

  const setValue = (next) => {
    setAnswers((prev) => ({ ...prev, [item.id]: next }));
  };

  const goPrev = () => setIndex((i) => Math.max(0, i - 1));

  const goNext = async () => {
    setSubmitting(true);
    try {
      await onSubmit(item, value);
    } catch (err) {
      console.error("Failed to submit answer", err);
    } finally {
      setSubmitting(false);
    }
    if (isLast) {
      navigate(nextRoute);
    } else {
      setIndex((i) => i + 1);
    }
  };

  useEffect(() => {
    const handler = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, value]);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-3 py-6 sm:gap-6 sm:px-4 sm:py-8 lg:max-w-5xl">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          {sectionLabel && (
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-navy-light">
              {sectionLabel(item)}
            </p>
          )}
          <p className="shrink-0 text-sm font-medium text-brand-navy-light">
            Question {index + 1} of {items.length}
          </p>
        </div>

        <div
          role="progressbar"
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={items.length}
          aria-label="Test progress"
          className="h-2 w-full overflow-hidden rounded-full bg-brand-surface"
        >
          <div
            className="h-full rounded-full bg-brand-teal transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div
        key={item.id}
        className="flex-1 animate-[question-fade-in_0.25s_ease-out] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6 lg:p-8"
      >
        {item.passage && (
          <div className="mb-6 max-h-64 overflow-y-auto rounded-lg bg-brand-bg p-4 text-sm leading-relaxed text-brand-navy/90">
            {item.passage}
          </div>
        )}

        {item.table && (
          <div className="mb-6">{item.table}</div>
        )}

        <h2 className="mb-6 text-lg font-medium text-brand-navy sm:text-xl">
          {item.prompt}
        </h2>

        {renderQuestion(item, value, setValue)}
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0 || submitting}
          className="w-full rounded-full border-2 border-brand-teal px-6 py-2 font-semibold text-brand-teal transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-brand-surface disabled:text-brand-surface sm:w-auto"
        >
          ← Prev
        </button>

        <span className="hidden text-xs text-brand-navy-light sm:inline">
          Use ← → to navigate
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-teal px-6 py-2 font-semibold text-white transition hover:bg-brand-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting && (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
            />
          )}
          {submitting ? "Saving…" : isLast ? finishLabel : "Next →"}
        </button>
      </div>
    </div>
  );
}
