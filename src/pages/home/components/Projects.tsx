import { Link } from "react-router-dom";
import SectionHeading from "@/components/base/SectionHeading";
import PaperTape from "@/components/base/PaperTape";
import { labReports } from "@/mocks/reports";

export default function Projects() {
  return (
    <section id="projects" className="relative w-full bg-secondary-50 py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 stripe-blue opacity-60" />
      <div className="w-full px-4 pt-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Projects · Lab reports"
            title={
              <>
                Selected experiments,
                <br />
                <span className="italic">written up properly</span>.
              </>
            }
            description="Each card opens the full report — abstract, theory, procedure, tables, calculations, and what went wrong."
          />
          <p className="font-script text-xl text-primary-600 md:pb-2">
            {labReports.length} reports, more on the way
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {labReports.map((report, index) => (
            <Link
              key={report.slug}
              to={`/projects/${report.slug}`}
              className="group relative block border border-primary-200/80 bg-background-50 transition-colors hover:border-primary-400/80"
            >
              <div className="relative h-[220px] w-full overflow-hidden bg-secondary-100 md:h-[250px]">
                <img
                  src={report.image}
                  alt={report.imageAlt}
                  title={`${report.title} — lab report`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <PaperTape className="left-4 top-4 rotate-[-8deg]" />
                <span className="absolute right-4 top-4 rounded-full bg-background-50/95 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-foreground-700">
                  {String(index + 1).padStart(2, "0")} / {report.course.split("—")[0].trim()}
                </span>
              </div>

              <div className="p-5 md:p-7">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary-600">
                  {report.course}
                </p>
                <h3 className="mt-2 font-heading text-2xl leading-tight text-foreground-950 md:text-[28px]">
                  {report.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-foreground-700">
                  {report.teaser}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {report.metrics.slice(0, 3).map((metric) => (
                    <span
                      key={metric.label}
                      className="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1.5 text-[11px] text-secondary-900"
                    >
                      <span className="font-medium">{metric.value}</span>
                      <span className="ml-1 text-secondary-700">{metric.label.toLowerCase()}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-primary-200/70 pt-4">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-foreground-500">
                    {report.performed}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-primary-600">
                    Read the report
                    <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 border border-dashed border-accent-300 bg-background-50/70 px-5 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-[0.24em] text-accent-700">
                On the bench · still running
              </p>
              <h3 className="mt-2 font-heading text-xl leading-tight text-foreground-950">
                Cream Blush — Wear &amp; Foundation Compatibility
              </h3>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-foreground-700">
                A control cream blush plus four single-variable variants — low-melting butters, more
                candelilla wax, more castor oil, more dimethicone — judged on wear and on whether the
                blush lifts the foundation underneath it. The formulations are weighed and the test
                methods are set; the results table is still empty, so this one stays off the shelf
                until the numbers are real.
              </p>
            </div>
            <span className="whitespace-nowrap border border-accent-300 bg-accent-100 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-accent-900">
              CHEM 290R
            </span>
          </div>
        </div>

        <div className="mt-4 border border-dashed border-primary-300 bg-background-50/70 px-5 py-5">
          <p className="text-[13px] leading-relaxed text-foreground-700">
            <span className="font-heading italic text-base text-primary-600">Coming next — </span>
            the NMR interpretation write-up from the second half of the organic sequence, plus a
            kinetics study from quantitative analysis. Reports go up when a course wraps up, not
            before.
          </p>
        </div>
      </div>
    </section>
  );
}