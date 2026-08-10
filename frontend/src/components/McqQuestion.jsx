const LETTERS = ["a", "b", "c", "d", "e", "f"];

/**
 * Lettered multiple-choice options (Parts 5 and 10).
 * `options` is either an array of strings (value === label, e.g. Part 10's
 * exact-text answers) or `{ value, label }` objects (e.g. Part 5's letter-coded
 * answers, where the backend's correctAnswers table keys off "a"/"b"/"c").
 */
export default function McqQuestion({ options, value, onChange }) {
  const normalized = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option
  );

  return (
    <div role="radiogroup" className="flex flex-col gap-3">
      {normalized.map((option, i) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 sm:text-base ${
              selected
                ? "border-brand-teal bg-brand-teal/10 text-brand-navy"
                : "border-brand-surface text-brand-navy hover:border-brand-navy-lighter"
            }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                selected ? "bg-brand-teal text-white" : "bg-brand-surface text-brand-navy"
              }`}
            >
              {LETTERS[i]}
            </span>
            <span className="flex-1">{option.label}</span>
            {selected && (
              <span aria-hidden="true" className="shrink-0 text-brand-teal">
                ✓
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
