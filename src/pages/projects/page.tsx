import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import SiteNav from "@/components/feature/SiteNav";
import SiteFooter from "@/components/feature/SiteFooter";
import PaperTape from "@/components/base/PaperTape";
import ReportBlocks from "@/pages/projects/components/ReportBlocks";
import { findReport, labReports } from "@/mocks/reports";

export default function ProjectDetail() {
  const { slug } = useParams();
  const report = findReport(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!report) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-background-50">
        <SiteNav />
        <main className="flex flex-1 items-center justify-center px-4 py-24">
          <div className="max-w-md border border-primary-200 bg-background-50 px-8 py-10 text-center">
            <p className="font-script text-2xl text-primary-600">nothing on this page</p>
            <h1 className="mt-2 font-heading text-3xl text-foreground-950">Report not found</h1>
            <p className="mt-3 text-sm leading-relaxed text-foreground-700">
              This report may have been renamed. Head back to the project list to see every write-up
              currently published.
            </p>
            <Link
              to="/#projects"
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-background-50"
            >
              All lab reports
              <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const others = labReports.filter((item) => item.slug !== report.slug);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background-50">
      <SiteNav />

      <main className="w-full flex-1">
        <section className="relative w-full overflow-hidden border-b border-primary-200/70 bg-background-50">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-8 stripe-blue opacity-60" />
          <div className="w-full px-4 pb-12 pt-10 md:px-10 md:pb-16 md:pt-14">
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-foreground-500">
              <Link to="/" className="transition-colors hover:text-primary-600">
                Home
              </Link>
              <span>/</span>
              <Link to="/#projects" className="transition-colors hover:text-primary-600">
                Lab reports
              </Link>
              <span>/</span>
              <span className="text-foreground-700">{report.course.split("—")[0].trim()}</span>
            </div>

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div className="reveal">
                <p className="text-[10px] uppercase tracking-[0.26em] text-primary-600">
                  {report.course}
                </p>
                <h1 className="mt-4 font-heading text-[34px] leading-[1.08] text-foreground-950 md:text-[46px]">
                  {report.title}
                </h1>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-foreground-700">
                  {report.subtitle}
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-[9px] uppercase tracking-[0.22em] text-foreground-500">
                      Experiment performed
                    </dt>
                    <dd className="mt-1 text-[13px] text-foreground-900">{report.performed}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] uppercase tracking-[0.22em] text-foreground-500">
                      Report date
                    </dt>
                    <dd className="mt-1 text-[13px] text-foreground-900">{report.reported}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-2">
                  {report.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1 text-[10.5px] text-secondary-900"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  {report.pdfUrl && (
                    <a
                      href={report.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-background-50 transition-colors hover:bg-primary-600"
                    >
                      <i className="ri-file-pdf-line text-sm" />
                      Original PDF
                    </a>
                  )}
                  <Link
                    to="/#projects"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary-400/70 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-foreground-900 transition-colors hover:bg-background-100"
                  >
                    <i className="ri-grid-line text-sm" />
                    All reports
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[420px]">
                <div className="rotate-[2deg] border-[9px] border-background-50 bg-background-100">
                  <PaperTape className="-left-5 -top-3 rotate-[-7deg]" />
                  <div className="h-[220px] w-full overflow-hidden md:h-[260px]">
                    <img
                      src={report.image}
                      alt={report.imageAlt}
                      title={`${report.title} — laboratory report`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <p className="mt-3 text-right font-script text-lg text-primary-600">
                  {report.course.split("—")[0].trim()} · student write-up
                </p>
              </div>
            </div>

            <div className="mt-10 border border-primary-200/80 bg-background-100/60 px-5 py-6 md:px-8 md:py-7">
              <p className="text-[9px] uppercase tracking-[0.28em] text-foreground-500">Abstract</p>
              <p className="mt-3 max-w-4xl text-[14px] leading-[1.9] text-foreground-800">
                {report.abstract}
              </p>
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary-50 py-8">
          <div className="w-full px-4 md:px-10">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {report.metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`border px-4 py-4 ${
                    index % 2 === 0
                      ? "border-secondary-300 bg-background-50"
                      : "border-accent-300 bg-accent-100"
                  }`}
                >
                  <p className="font-heading text-2xl leading-none text-foreground-950 md:text-[28px]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-foreground-700">
                    {metric.label}
                  </p>
                  {metric.note && (
                    <p className="mt-1 text-[11px] text-foreground-500">{metric.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-16">
          <div className="w-full px-4 md:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
              <aside className="lg:sticky lg:top-28 lg:self-start">
                <p className="text-[9px] uppercase tracking-[0.26em] text-foreground-500">
                  On this page
                </p>
                <nav className="mt-4 flex flex-col border-l border-primary-200">
                  {report.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-3 border-l-2 border-transparent py-2 pl-4 text-[12.5px] text-foreground-600 transition-colors hover:border-primary-400 hover:text-primary-700"
                    >
                      <span className="font-heading text-[11px] text-foreground-400 group-hover:text-primary-400">
                        {section.label}
                      </span>
                      {section.title}
                    </a>
                  ))}
                </nav>

                <div className="mt-8 border border-dashed border-primary-300 px-4 py-4">
                  <p className="text-[11px] leading-relaxed text-foreground-600">
                    Every number below comes from the original lab notebook, transcribed without
                    rounding the recorded values.
                  </p>
                </div>

                <Link
                  to="/#projects"
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-primary-600 hover:text-primary-700"
                >
                  <i className="ri-arrow-left-line" />
                  All reports
                </Link>
              </aside>

              <div className="min-w-0">
                {report.sections.map((section) => (
                  <article key={section.id} id={section.id} className="mb-12 scroll-mt-28 last:mb-0">
                    <div className="flex items-baseline gap-4 border-b border-primary-200/80 pb-3">
                      <span className="font-heading text-sm text-primary-400">{section.label}</span>
                      <h2 className="font-heading text-[24px] leading-snug text-foreground-950 md:text-[30px]">
                        {section.title}
                      </h2>
                    </div>
                    <div className="mt-4">
                      <ReportBlocks blocks={section.blocks} />
                    </div>
                  </article>
                ))}

                <div className="mt-6 border-t border-primary-200/80 pt-8">
                  <p className="text-[9px] uppercase tracking-[0.26em] text-foreground-500">
                    Key takeaways
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {report.takeaways.map((takeaway, index) => (
                      <div
                        key={takeaway.slice(0, 24)}
                        className={`border px-4 py-4 text-[12.5px] leading-relaxed text-foreground-800 ${
                          index === 1 ? "border-accent-300 bg-accent-50" : "border-secondary-300 bg-secondary-50"
                        }`}
                      >
                        <span className="font-heading text-sm text-primary-500">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-2">{takeaway}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section className="w-full bg-background-100/70 py-12 md:py-16">
            <div className="w-full px-4 md:px-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-heading text-2xl text-foreground-950 md:text-3xl">
                  Keep reading <span className="italic text-primary-500">another report</span>
                </h2>
                <p className="font-script text-lg text-primary-600">the bench is never empty</p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {others.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/projects/${other.slug}`}
                    className="group flex items-center gap-4 border border-primary-200/80 bg-background-50 px-4 py-4 transition-colors hover:border-primary-400"
                  >
                    <div className="h-16 w-20 shrink-0 overflow-hidden bg-secondary-100">
                      <img
                        src={other.image}
                        alt={other.imageAlt}
                        title={other.title}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-primary-600">
                        {other.course.split("—")[0].trim()}
                      </p>
                      <p className="mt-1 truncate font-heading text-lg text-foreground-950">
                        {other.title}
                      </p>
                    </div>
                    <i className="ri-arrow-right-line ml-auto text-foreground-500 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}