import { profile } from "@/mocks/profile";

export default function Marquee() {
  const blocks = [0, 1];
  return (
    <div className="w-full overflow-hidden border-y border-primary-950/30 bg-primary-700 py-3">
      <div className="flex w-max animate-marquee">
        {blocks.map((block) => (
          <div key={block} className="flex items-center">
            {profile.marqueeItems.map((item) => (
              <span key={`${block}-${item}`} className="flex items-center">
                <span className="whitespace-nowrap px-5 text-[10px] uppercase tracking-[0.26em] text-background-100/90">
                  {item}
                </span>
                <i className="ri-sparkling-fill text-[9px] text-accent-300" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}