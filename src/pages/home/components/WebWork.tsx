import SectionHeading from "@/components/base/SectionHeading";
import PaperTape from "@/components/base/PaperTape";

const LIVE_URL = "https://elysianlin.github.io/morethanFl0wer/";

const stack = ["HTML & CSS", "JavaScript", "Responsive layout", "GitHub Pages"];

const built = [
  "A full-bleed hero with a serif wordmark, a shop call-to-action, and a soft photographic backdrop.",
  "A product grid of crocheted bouquets with price ranges, a wishlist heart on every card, and a view-all link into the catalogue.",
  "Booking, About, FAQ, and Contact pages wired into the footer so a visitor can move from browsing to ordering.",
  "A mobile-first layout — search, account, and cart controls collapse cleanly as the screen narrows.",
];

export default function WebWork() {
  return (
    <section id="web-work" className="w-full bg-background-100 py-16 md:py-24">
      <div className="w-full px-4 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Web work · Front-end"
            title={
              <>
                A shop I built,
                <br />
                <span className="italic">not just designed</span>.
              </>
            }
            description="Away from the bench I study web development. This is a complete storefront for a handmade crochet flower business — built, laid out, and shipped."
          />
          <p className="font-script text-xl text-accent-600 md:pb-2">live on GitHub Pages</p>
        </div>

        <article className="relative mt-12 grid grid-cols-1 overflow-hidden border border-primary-200/80 bg-background-50 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative h-[260px] w-full overflow-hidden bg-secondary-100 md:h-[340px] lg:h-full lg:min-h-[420px]">
            <img
              src="https://readdy.ai/api/search-image?query=Stylized%20editorial%20paper%20collage%20of%20a%20cream%20crocheted%20flower%20bouquet%20resting%20on%20a%20pale%20linen%20surface%20beside%20a%20small%20kraft%20card%2C%20soft%20ivory%20and%20dusty%20rose%20paper%20textures%2C%20flat%20cut%20paper%20illustration%2C%20warm%20diffused%20daylight%2C%20minimal%20handmade%20craft%20aesthetic%2C%20generous%20negative%20space&width=1200&height=900&seq=webwork-crochet-shop-01&orientation=landscape&nocache=true"
              alt="Paper collage illustration of a cream crocheted bouquet on linen"
              title="More Than Fl0wers — crochet flower shop website"
              className="h-full w-full object-cover object-top"
            />
            <PaperTape className="left-4 top-4 rotate-[-9deg]" />
            <span className="absolute bottom-4 left-4 rounded-full bg-background-50/95 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-foreground-700">
              E-commerce · 2026
            </span>
          </div>

          <div className="flex flex-col justify-between p-5 md:p-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-accent-700">
                Personal project — front-end
              </p>
              <h3 className="mt-2 font-heading text-2xl leading-tight text-foreground-950 md:text-[30px]">
                More Than Fl0wers
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-foreground-700">
                A shop for hand-crocheted bouquets that never wilt. I built the whole thing myself:
                the cream-and-serif visual system, the product catalogue with price ranges, the
                booking path, and the responsive behaviour that keeps the grid intact on a phone.
              </p>

              <ul className="mt-5 space-y-3">
                {built.map((item) => (
                  <li
                    key={item.slice(0, 26)}
                    className="flex gap-3 text-[13px] leading-relaxed text-foreground-700"
                  >
                    <i className="ri-check-line mt-[3px] text-accent-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span
                    key={item}
                    className="whitespace-nowrap border border-secondary-300 bg-secondary-50 px-3 py-1 text-[11px] text-secondary-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-primary-200/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[10px] uppercase tracking-[0.16em] text-foreground-500">
                elysianlin.github.io/morethanFl0wer
              </span>
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-primary-500 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                Visit the live site
                <i className="ri-external-link-line" />
              </a>
            </div>
          </div>
        </article>

        <div className="mt-7 border border-dashed border-accent-300 bg-background-50/70 px-5 py-5">
          <p className="text-[13px] leading-relaxed text-foreground-700">
            <span className="font-heading italic text-base text-accent-700">Why it belongs here — </span>
            the same instinct runs through both halves of this page: build the thing, then write down
            honestly what worked and what did not. A storefront and a lab report are both arguments
            that someone else has to be able to follow.
          </p>
        </div>
      </div>
    </section>
  );
}