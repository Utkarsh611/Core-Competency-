/** 5-point scale buttons (Parts 6, 8, 9) — `options` supplies the scale's own labels. */
export default function LikertQuestion({ options, value, onChange }) {
  return (
    <div role="radiogroup" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option)}
            className={`flex-1 basis-full rounded-xl border-2 px-3 py-3 text-center text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 sm:basis-auto sm:min-w-[7rem] ${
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
