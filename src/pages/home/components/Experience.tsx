import SectionHeading from "@/components/base/SectionHeading";
import { profile } from "@/mocks/profile";

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-background-50 py-16 md:py-24">
      <div className="w-full px-4 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Experience"
              title={
                <>
                  Standing at the bench
                  <br />
                  <span className="italic">and the whiteboard</span>.
                </>
              }
              description="Two teaching roles, one goal: make the experiment make sense — for the students and for the record."
            />
            <div className="mt-8 max-w-[300px] rotate-[-1.5deg] border border-secondary-300 bg-secondary-100 px-5 py-5">
              <p className="text-[9px] uppercase tracking-[0.24em] text-secondary-800">In a week</p>
              <ul className="mt-3 space-y-2 text-[13px] leading-snug text-foreground-900">
                <li className="flex gap-2">
                  <span className="text-secondary-700">—</span> 4 lab sections supervised
                </li>
                <li className="flex gap-2">
                  <span className="text-secondary-700">—</span> 35+ reports graded in 48 h
                </li>
                <li className="flex gap-2">
                  <span className="text-secondary-700">—</span> 15+ student questions answered
                </li>
              </ul>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-[15px] top-2 hidden h-[calc(100%-16px)] w-[1px] bg-primary-200 sm:block" />
            <div className="space-y-8">
              {profile.experience.map((job, index) => (
                <article key={job.role} className="relative sm:pl-14">
                  <span className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full border border-primary-300 bg-background-50 font-heading text-xs text-primary-600 sm:flex">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="border border-primary-200/80 bg-background-100/60 px-5 py-6 md:px-7 md:py-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-xl leading-snug text-foreground-950 md:text-2xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-[13px] text-foreground-700">{job.org}</p>
                      </div>
                      <div className="text-right">
                        <p className="whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-foreground-600">
                          {job.period}
                        </p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-foreground-400">
                          {job.location}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="whitespace-nowrap rounded-full bg-accent-100 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-accent-900"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-3">
                      {job.points.map((point) => (
                        <li key={point.slice(0, 24)} className="flex gap-3 text-[13.5px] leading-relaxed text-foreground-700">
                          <i className="ri-check-line mt-[3px] text-primary-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 w-[calc(100%-12px)] border border-primary-200/80 bg-background-50 px-5 py-5 lg:translate-x-[33px]">
              <p className="text-[9px] uppercase tracking-[0.24em] text-foreground-600">
                Professional strengths
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.strengths.map((strength) => (
                  <span
                    key={strength}
                    className="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1 text-[11px] text-secondary-900"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}