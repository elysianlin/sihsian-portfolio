import SectionHeading from "@/components/base/SectionHeading";
import { profile } from "@/mocks/profile";

const tones = [
  "bg-accent-100 border-accent-300 text-foreground-900",
  "bg-secondary-100 border-secondary-300 text-foreground-900",
  "bg-background-50 border-background-300 text-foreground-900",
];

export default function Skills() {
  return (
    <section id="skills" className="relative w-full bg-primary-900 py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-8 stripe-cocoa opacity-60" />
      <div className="w-full px-4 pt-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Skills"
            tone="light"
            title={
              <>
                What my hands know
                <br />
                <span className="italic text-accent-200">at the bench</span>.
              </>
            }
          />
          <p className="max-w-xs text-[13px] leading-relaxed text-background-300 md:pb-2">
            Grouped by technique, from the routine titration to the air-sensitive synthesis that
            keeps you honest.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skillGroups.map((group, index) => (
            <article
              key={group.title}
              className={`border px-5 py-6 ${tones[index % tones.length]} ${
                index % 2 === 0 ? "rotate-[-1deg]" : "rotate-[0.8deg]"
              } transition-transform duration-300 hover:rotate-0`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-foreground-500">
                    {group.note}
                  </p>
                  <h3 className="mt-2 font-heading text-xl leading-tight text-foreground-950">
                    {group.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground-900/15 bg-background-50/70 text-foreground-800">
                  <i className={`${group.icon} text-base`} />
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2 text-[12.5px] leading-relaxed">
                    <i className="ri-add-line mt-[2px] text-foreground-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article
            className={`border px-5 py-6 ${tones[profile.skillGroups.length % tones.length]} ${
              profile.skillGroups.length % 2 === 0 ? "rotate-[-1deg]" : "rotate-[0.8deg]"
            } transition-transform duration-300 hover:rotate-0`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-foreground-500">
                  Spoken &amp; written
                </p>
                <h3 className="mt-2 font-heading text-xl leading-tight text-foreground-950">
                  Languages
                </h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground-900/15 bg-background-50/70 text-foreground-800">
                <i className="ri-translate-2 text-base" />
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {profile.languages.split("·").map((language) => (
                <li
                  key={language.trim()}
                  className="flex gap-2 text-[12.5px] leading-relaxed"
                >
                  <i className="ri-add-line mt-[2px] text-foreground-500" />
                  <span>{language.trim()}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

      </div>
    </section>
  );
}