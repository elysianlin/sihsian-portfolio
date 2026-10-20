type SiteLogoProps = {
  className?: string;
  imgClassName?: string;
  alt?: string;
};

const LOGO_SRC =
  "https://public.readdy.ai/ai/img_res/105602e4-f186-4454-a7aa-5f5f535783ee.png";

export default function SiteLogo({
  className = "",
  imgClassName = "",
  alt = "SiHSiAN — the personal mark of Sih-Sian Lin, from Taiwan",
}: SiteLogoProps) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <img
        src={LOGO_SRC}
        alt={alt}
        title="SiHSiAN — Sih-Sian Lin, from Taiwan"
        className={`h-full w-auto max-w-full object-contain ${imgClassName}`}
      />
    </span>
  );
}