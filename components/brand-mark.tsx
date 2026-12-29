import { cn } from "@/lib/cn";

/**
 * Dove Computers mark: a wing drawn from three ascending strokes that read as
 * both a bird in flight and a rising signal. Paired with a tight wordmark.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      role="presentation"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
      fill="none"
    >
      <path d="M3.2 20.6 15.4 6.4l3.1 5.2L9.7 24.2 3.2 20.6Z" fill="currentColor" />
      <path d="M15.1 24.9 26 8.1l3 6.6-8.3 12.2-5.6-2Z" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <BrandMark
        className={cn(
          "h-7 w-7 transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5",
          tone === "light" ? "text-white" : "text-ink",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[17px] font-semibold tracking-[-0.02em]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          Dove Computers
        </span>
        <span
          className={cn(
            "mt-1 text-[9px] font-medium uppercase tracking-[0.28em]",
            tone === "light" ? "text-white/45" : "text-ink-400",
          )}
        >
          Nairobi · Kenya
        </span>
      </span>
    </span>
  );
}
