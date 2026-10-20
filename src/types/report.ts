export type ReportTableAlign = "left" | "right";

export type ReportBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "numbers"; items: string[] }
  | {
      type: "table";
      caption?: string;
      headers: string[];
      rows: string[][];
      align?: ReportTableAlign[];
    }
  | { type: "callout"; label?: string; text: string }
  | { type: "formula"; lines: string[] }
  | { type: "steps"; items: { title: string; text: string }[] };

export interface ReportSection {
  id: string;
  label: string;
  title: string;
  blocks: ReportBlock[];
}

export interface ReportMetric {
  value: string;
  label: string;
  note?: string;
}

export interface LabReport {
  slug: string;
  course: string;
  title: string;
  subtitle: string;
  performed: string;
  reported: string;
  pdfUrl: string;
  keywords: string[];
  abstract: string;
  teaser: string;
  tone: "secondary" | "accent";
  image: string;
  imageAlt: string;
  metrics: ReportMetric[];
  sections: ReportSection[];
  takeaways: string[];
}