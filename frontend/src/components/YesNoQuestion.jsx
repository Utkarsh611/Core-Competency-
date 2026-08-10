/** Yes/No buttons (Part 7). */
export default function YesNoQuestion({ value, onChange }) {
  return (
    <div role="radiogroup" className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      {["Yes", "No"].map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option)}
            className={`flex-1 rounded-xl border-2 px-4 py-3 text-center font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 ${
              selected
                ? "border-brand-teal bg-brand-teal text-white"
                : "border-brand-surface text-brand-navy hover:border-brand-navy-lighter"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
