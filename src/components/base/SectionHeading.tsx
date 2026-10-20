import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "flex flex-col items-center text-center" : ""}>
      {eyebrow && (
        <div className={`flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}>
          <span
            className={`h-[1px] w-8 ${tone === "dark" ? "bg-primary-400/60" : "bg-accent-300/70"}`}
          />
          <span
            className={`text-[10px] uppercase tracking-[0.3em] ${
              tone === "dark" ? "text-foreground-600" : "text-accent-200"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`mt-4 font-heading text-3xl leading-[1.15] md:text-[42px] ${
          tone === "dark" ? "text-foreground-950" : "text-background-50"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-xl text-sm leading-relaxed md:text-[15px] ${
            tone === "dark" ? "text-foreground-700" : "text-background-200"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}