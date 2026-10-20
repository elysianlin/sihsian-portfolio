import { Link } from "react-router-dom";
import { profile } from "@/mocks/profile";
import PaperTape from "@/components/base/PaperTape";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative w-full overflow-hidden bg-background-50">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] stripe-blue opacity-70 lg:block" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-full bg-gradient-to-r from-background-50 via-background-50/90 to-transparent lg:block" />

      <div className="relative w-full px-4 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="reveal">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-primary-400/70" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-foreground-600">
                Portfolio · Chemistry & Writing
              </span>
            </div>

            <h1 className="mt-6 font-heading text-[40px] leading-[1.03] text-foreground-950 sm:text-[52px] lg:text-[60px]">
              Think like a proton.
              <br />
              Always{" "}
              <span className="italic text-primary-500 border-b-2 border-accent-400/70">
                Positive
              </span>
              .
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-foreground-700">
              {profile.heroIntro}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="cursor-pointer whitespace-nowrap rounded-full bg-primary-500 px-7 py-3.5 text-[10px] uppercase tracking-[0.22em] text-background-50 transition-colors hover:bg-primary-600"
              >
                Read my lab reports
              </button>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary-400/70 px-7 py-3.5 text-[10px] uppercase tracking-[0.22em] text-foreground-900 transition-colors hover:bg-primary-50"
              >
                <i className="ri-download-line text-sm" />
                Resume
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {profile.highlights.slice(0, 3).map((item) => (
                <div key={item.label} className="flex items-baseline gap-2">
                  <span className="font-heading text-2xl text-primary-500">{item.value}</span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-foreground-600">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative mx-auto w-full max-w-[430px] lg:max-w-[470px]" style={{ animationDelay: "120ms" }}>
            <div className="relative rotate-[-2deg] border-[10px] border-background-50 bg-background-100 p-2">
              <PaperTape className="-left-6 -top-3 rotate-[-8deg]" />
              <PaperTape className="-right-6 -bottom-3 rotate-[-4deg]" />
              <div className="relative h-[300px] w-full overflow-hidden bg-secondary-100 sm:h-[360px] lg:h-[420px]">
                <img
                  src="https://readdy.ai/api/search-image?query=Stylized%20paper%20collage%20illustration%20of%20a%20warm%20chemistry%20laboratory%20bench%20with%20glass%20beakers%2C%20a%20buret%20on%20a%20stand%2C%20folded%20notebook%20pages%20and%20a%20small%20pressed%20flower%2C%20cream%20and%20powder%20blue%20paper%20textures%2C%20flat%20editorial%20cut%20paper%20art%2C%20soft%20daylight%2C%20calm%20minimal%20composition&width=800&height=900&seq=portfolio-hero-lab-collage-01&orientation=portrait"
                  alt="Paper collage illustration of a chemistry bench with beakers and a buret"
                  title="Sih-Sian Lin — chemistry portfolio"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2 flex items-center justify-between px-1 pb-1">
                <span className="font-script text-lg text-primary-600">in the lab, 2026</span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-foreground-500">
                  Rexburg, ID
                </span>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-2 z-10 w-[190px] rotate-[3deg] border border-primary-200 bg-accent-100 px-4 py-4 sm:-left-6 sm:w-[215px]">
              <p className="text-[9px] uppercase tracking-[0.24em] text-primary-700">Currently</p>
              <p className="mt-2 text-[13px] leading-snug text-foreground-900">
                Laboratory Teaching Assistant, Department of Chemistry
              </p>
              <p className="mt-2 font-script text-base text-primary-600">say hello →</p>
            </div>

            <div className="absolute -right-1 top-6 z-10 flex h-[86px] w-[86px] rotate-[8deg] flex-col items-center justify-center rounded-full border border-dashed border-primary-400 bg-background-50/90 sm:-right-4">
              <span className="font-heading text-xl text-primary-600">3.99</span>
              <span className="text-[8px] uppercase tracking-[0.18em] text-foreground-600">GPA</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full px-4 pb-14 md:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-primary-200/70 pt-6 sm:flex-row sm:items-center">
          <p className="font-script text-xl text-primary-600">{profile.heroLine}</p>
          <Link
            to="/projects/gravimetric-determination-of-chloride"
            className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-foreground-700 hover:text-primary-600 transition-colors"
          >
            Latest report — Gravimetric determination of chloride
            <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}