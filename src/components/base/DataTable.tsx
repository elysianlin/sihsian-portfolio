import type { ReportTableAlign } from "@/types/report";

interface DataTableProps {
  headers: string[];
  rows: string[][];
  caption?: string;
  align?: ReportTableAlign[];
}

export default function DataTable({ headers, rows, caption, align }: DataTableProps) {
  const alignOf = (index: number) => (align?.[index] === "right" ? "text-right" : "text-left");

  return (
    <figure className="my-6 w-full">
      {caption && (
        <figcaption className="mb-2 text-[9px] uppercase tracking-[0.2em] text-foreground-500">
          {caption}
        </figcaption>
      )}
      <div className="w-full overflow-x-auto border border-primary-200/80 bg-background-50">
        <table className="w-full min-w-[560px] border-collapse text-[12.5px]">
          <thead>
            <tr className="border-b border-primary-300/70 bg-background-100/70">
              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`whitespace-nowrap px-3 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground-700 ${alignOf(index)}`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={`${rowIndex}-${row.join("-")}`}
                className="border-b border-primary-100 last:border-b-0 hover:bg-secondary-50/60"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className={`px-3 py-2.5 align-top text-foreground-800 ${alignOf(cellIndex)}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}