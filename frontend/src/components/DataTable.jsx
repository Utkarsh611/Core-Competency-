/** One of the 3 recurring reference tables shown alongside Part 10 numeracy questions. */
export default function DataTable({ caption, headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg ring-1 ring-brand-surface">
      <table className="w-full min-w-[280px] text-left text-sm sm:text-base">
        {caption && (
          <caption className="bg-brand-navy px-3 py-2 text-left font-semibold text-white">
            {caption}
          </caption>
        )}
        <thead className="bg-brand-surface text-brand-navy">
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col" className="px-3 py-2 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={`border-t border-brand-surface ${i % 2 === 1 ? "bg-brand-bg/60" : ""}`}
            >
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
