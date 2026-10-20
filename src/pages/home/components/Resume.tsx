import SectionHeading from "@/components/base/SectionHeading";
import PaperTape from "@/components/base/PaperTape";
import { profile } from "@/mocks/profile";

export default function Resume() {
  const { education } = profile;

  return (
    <section id="resume" className="relative w-full overflow-hidden bg-background-100/80 py-16 md:py-24">
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26%] stripe-blue opacity-50 lg:block" />
      <div className="relative w-full px-4 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Resume"
              title={
                <>
                  The short version,
                  <br />
                  <span className="italic">on one page</span>.
                </>
              }
              description="Biochemistry major with a web development minor, three semesters of teaching, and a notebook habit that keeps every result traceable."
            />

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary-500 px-7 py-3.5 text-[10px] uppercase tracking-[0.22em] text-background-50 transition-colors hover:bg-primary-600"
              >
                <i className="ri-file-download-line text-sm" />
                Download PDF
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary-400/70 px-7 py-3.5 text-[10px] uppercase tracking-[0.22em] text-foreground-900 transition-colors hover:bg-background-50"
              >
                <i className="ri-mail-send-line text-sm" />
                Request a copy
              </a>
            </div>

            <div className="mt-8 max-w-md border-l-2 border-accent-400 pl-5">
              <p className="font-script text-xl text-primary-600">coursework that mattered most</p>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground-700">
                Quantitative Analysis pushed me toward gravimetry and uncertainty analysis. Organic
                taught me patience with air-sensitive glassware. Web development is where the data
                tables eventually end up.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative rotate-[0.8deg] border border-primary-200 bg-background-50 p-6 md:p-9">
              <PaperTape className="-top-3 left-10 rotate-[-5deg]" />
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-primary-200/70 pb-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.28em] text-foreground-500">
                    Education
                  </p>
                  <h3 className="mt-2 font-heading text-2xl leading-tight text-foreground-950 md:text-[28px]">
                    {education.degree}
                  </h3>
                  <p className="mt-2 text-[13px] text-foreground-700">
                    {education.school} · {education.minor}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-foreground-600">
                    {education.period}
                  </p>
                  <p className="mt-2 inline-block border border-accent-300 bg-accent-100 px-3 py-1 text-[11px] text-accent-900">
                    GPA {profile.gpa}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[9px] uppercase tracking-[0.26em] text-foreground-500">
                  Relevant coursework
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1.5 text-[11.5px] text-secondary-900"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-primary-200/70 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.26em] text-foreground-500">
                    Focus
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground-700">
                    Analytical and organic chemistry, with an emphasis on quantitative method
                    development and clear scientific reporting.
                  </p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.26em] text-foreground-500">
                    Availability
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground-700">
                    Open to undergraduate research, spring or summer internships, and part-time
                    laboratory work. Also seeking a full-time role after graduation.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-right font-script text-lg text-primary-600">
              updated for the 2026–2027 academic year
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}