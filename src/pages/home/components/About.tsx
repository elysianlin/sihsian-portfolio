import SectionHeading from "@/components/base/SectionHeading";
import PaperTape from "@/components/base/PaperTape";
import { profile } from "@/mocks/profile";

const focusAreas = [
  {
    icon: "ri-brush-line",
    label: "Cosmetic formulation",
    note: "Anhydrous systems, texture, stability",
  },
  {
    icon: "ri-test-tube-line",
    label: "Analytical chemistry",
    note: "What the numbers actually mean",
  },
  {
    icon: "ri-code-s-slash-line",
    label: "Science on the web",
    note: "Making a good product findable",
  },
];

export default function About() {
  return (
    <section id="about" className="relative w-full bg-background-100/70 py-16 md:py-24">
      <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-6 stripe-butter lg:block" />
      <div className="w-full px-4 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[404px]">
            <div className="rotate-[1.5deg] border-[9px] border-background-50 bg-background-50 pb-3">
              <PaperTape className="-left-4 -top-3 rotate-[-6deg]" />
              <div className="h-[340px] w-full overflow-hidden bg-secondary-100 sm:h-[404px]">
                <img
                  src="https://storage.helloreaddy.io/project_files/f68dbe54-507b-4a77-8cd7-aa2f49de1067/affec9b8-850c-4114-857f-7f889c1ec5bc_compressed_IMG_5261.webp"
                  alt="Portrait of Sih-Sian Lin wearing a light blue collared shirt"
                  title="Sih-Sian Lin — portrait"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="mt-3 px-1 text-center font-script text-lg text-primary-600">
                Hi, I'm SihSian
              </p>
            </div>

            <div className="relative mt-6 border border-accent-300 bg-accent-100 px-5 py-5">
              <p className="text-[9px] uppercase tracking-[0.24em] text-primary-700">Academic snapshot</p>
              <dl className="mt-3 space-y-2 text-[13px] text-foreground-900">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">Major</dt>
                  <dd className="text-right font-heading text-base leading-snug">
                    Biochemistry
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">Minor</dt>
                  <dd className="text-right font-heading text-base leading-snug">
                    Web Development
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">GPA</dt>
                  <dd className="font-heading text-base">{profile.gpa}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">Graduating</dt>
                  <dd className="font-heading text-base">Sep 2028</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">Next step</dt>
                  <dd className="text-right font-heading text-base leading-snug">
                    M.S. Cosmetic Science
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">From</dt>
                  <dd className="font-heading text-base">{profile.hometown}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">Born</dt>
                  <dd className="font-heading text-base">{profile.birthday}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-foreground-600">Languages</dt>
                  <dd className="text-right">Chinese · English</dd>
                </div>
              </dl>
            </div>

            <div className="mx-auto mt-10 w-full max-w-[344px]">
              <div className="rotate-[-2deg] border-[7px] border-background-50 bg-background-50 pb-2 lg:translate-x-[104px] lg:translate-y-[31px]">
                <PaperTape className="-right-3 -top-3 left-auto rotate-[7deg]" />
                <div className="h-[242px] w-full overflow-hidden bg-secondary-100">
                  <img
                    src="https://readdy.ai/api/search-image?query=Stylized%20paper%20collage%20illustration%20of%20an%20open%20laboratory%20notebook%20with%20handwritten%20data%20tables%2C%20a%20pencil%2C%20a%20watch%20glass%20and%20small%20white%20crystals%2C%20cream%20and%20powder%20blue%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20soft%20warm%20daylight%2C%20tidy%20minimal%20composition&width=760&height=900&seq=portfolio-about-notebook-01&orientation=portrait"
                    alt="Paper collage illustration of a laboratory notebook, pencil, and watch glass"
                    title="Sih-Sian Lin — laboratory notebook"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-2 px-1 text-center font-script text-[15px] text-primary-600">
                  notes, always in pencil first
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="About me"
              title={
                <>
                  Curious about how things work,
                  <br className="hidden md:block" /> <span className="italic">from molecule to skin</span>.
                </>
              }
            />
            <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-foreground-700">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-accent-500 bg-accent-100/70 px-5 py-4">
              <p className="font-heading text-[15.5px] italic leading-relaxed text-foreground-900">
                “Molecules need a push — activation energy — before they can become something else.
                Growth is not so different.”
              </p>
              <footer className="mt-2 text-[9px] uppercase tracking-[0.22em] text-accent-700">
                What organic chemistry taught me
              </footer>
            </blockquote>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {focusAreas.map((area) => (
                <div
                  key={area.label}
                  className="border border-primary-200/70 bg-background-50 px-4 py-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-100 text-secondary-800">
                    <i className={`${area.icon} text-base`} />
                  </span>
                  <p className="mt-3 text-sm font-medium text-foreground-950">{area.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-600">{area.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-primary-200/70 pt-6 text-xs text-foreground-600">
              <span className="flex items-center gap-2">
                <i className="ri-map-pin-line text-primary-500" />
                {profile.location}
              </span>
              <span className="flex items-center gap-2">
                <i className="ri-mail-line text-primary-500" />
                {profile.email}
              </span>
              <span className="flex items-center gap-2">
                <i className="ri-phone-line text-primary-500" />
                {profile.phone}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}