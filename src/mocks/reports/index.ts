import type { LabReport } from "@/types/report";
import { dyesReport } from "@/mocks/reports/dyes";
import { ferroceneReport } from "@/mocks/reports/ferrocene";
import { grignardReport } from "@/mocks/reports/grignard";
import { manganeseReport } from "@/mocks/reports/manganese";
import { chlorideReport } from "@/mocks/reports/chloride";
import { turbidityReport } from "@/mocks/reports/turbidity";
import { lipBalmReport } from "@/mocks/reports/lipbalm";

export const labReports: LabReport[] = [
  lipBalmReport,
  dyesReport,
  grignardReport,
  manganeseReport,
  turbidityReport,
  chlorideReport,
  ferroceneReport,
];

export const findReport = (slug?: string): LabReport | undefined =>
  labReports.find((report) => report.slug === slug);