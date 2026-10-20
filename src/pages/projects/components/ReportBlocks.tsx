import DataTable from "@/components/base/DataTable";
import type { ReportBlock } from "@/types/report";

interface ReportBlocksProps {
  blocks: ReportBlock[];
}

export default function ReportBlocks({ blocks }: ReportBlocksProps) {
  return (
    <div className="space-y-1">
      {blocks.map((block, index) => {
        const key = `block-${index}`;

        if (block.type === "paragraph") {
          return (
            <p key={key} className="my-4 text-[14.5px] leading-[1.9] text-foreground-700">
              {block.text}
            </p>
          );
        }

        if (block.type === "bullets") {
          return (
            <ul key={key} className="my-4 space-y-2.5">
              {block.items.map((item) => (
                <li key={item.slice(0, 30)} className="flex gap-3 text-[14px] leading-[1.8] text-foreground-700">
                  <i className="ri-subtract-line mt-[5px] shrink-0 text-primary-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "numbers") {
          return (
            <ol key={key} className="my-5 space-y-3">
              {block.items.map((item, itemIndex) => (
                <li key={item.slice(0, 30)} className="flex gap-4 text-[14px] leading-[1.8] text-foreground-700">
                  <span className="mt-[1px] font-heading text-base text-primary-400">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "table") {
          return (
            <DataTable
              key={key}
              headers={block.headers}
              rows={block.rows}
              caption={block.caption}
              align={block.align}
            />
          );
        }

        if (block.type === "callout") {
          return (
            <aside
              key={key}
              className="my-6 border border-accent-300/80 bg-accent-50 px-5 py-4"
            >
              {block.label && (
                <p className="text-[9px] uppercase tracking-[0.24em] text-accent-900">
                  {block.label}
                </p>
              )}
              <p className="mt-2 text-[13.5px] leading-[1.8] text-foreground-800">{block.text}</p>
            </aside>
          );
        }

        if (block.type === "formula") {
          return (
            <div
              key={key}
              className="my-5 border-l-2 border-primary-300 bg-background-100/70 px-4 py-4"
            >
              {block.lines.map((line) => (
                <p
                  key={line}
                  className="break-words py-1 font-mono text-[12px] leading-relaxed text-foreground-900"
                >
                  {line}
                </p>
              ))}
            </div>
          );
        }

        return (
          <div key={key} className="my-6 space-y-4">
            {block.items.map((step, stepIndex) => (
              <div key={step.title} className="flex gap-4 border border-primary-200/70 bg-background-50 px-4 py-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-100 font-heading text-xs text-secondary-900">
                  {stepIndex + 1}
                </span>
                <div>
                  <p className="text-[13px] font-medium text-foreground-950">{step.title}</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.8] text-foreground-700">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}