interface PaperTapeProps {
  className?: string;
}

export default function PaperTape({ className = "" }: PaperTapeProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-5 w-20 border-y border-accent-400/40 bg-accent-200/70 ${className}`}
    />
  );
}