const MAX_LINES = 10;

/**
 * Expandable multi-line text input, replacing the old `.lines` input-list
 * pattern from public/scripts/app.js. `value` is an array of strings.
 * Single-line questions just use a one-element array.
 */
export default function FreeTextQuestion({ value, onChange, multiline = false }) {
  const lines = Array.isArray(value) && value.length > 0 ? value : [""];

  const updateLine = (i, text) => {
    const next = [...lines];
    next[i] = text;
    onChange(next);
  };

  const handleKeyDown = (i, e) => {
    if (!multiline) return;
    if (e.key === "Enter" && i === lines.length - 1 && lines.length < MAX_LINES) {
      e.preventDefault();
      onChange([...lines, ""]);
    } else if (e.key === "Backspace" && lines[i] === "" && lines.length > 1) {
      e.preventDefault();
      onChange(lines.filter((_, idx) => idx !== i));
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {lines.map((line, i) => (
        <input
          key={i}
          type="text"
          value={line}
          onChange={(e) => updateLine(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          placeholder={multiline ? "Type your answer, press Enter for a new line" : "Type your answer"}
          aria-label={multiline ? `Line ${i + 1}` : "Your answer"}
          className="w-full border-0 border-b-2 border-brand-surface bg-transparent px-1 py-2 text-sm text-brand-navy outline-none transition focus:border-brand-teal sm:text-base"
        />
      ))}
      {multiline && (
        <p className="text-xs text-brand-navy-light">
          {lines.length} of {MAX_LINES} lines used — press Enter for a new line, Backspace on an empty line to remove it.
        </p>
      )}
    </div>
  );
}
