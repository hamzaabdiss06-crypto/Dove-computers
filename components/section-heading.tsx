import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className={cn("eyebrow", tone === "light" && "text-white/40")}>
            <span className={cn("mr-3 inline-block h-px w-6 align-middle", tone === "light" ? "bg-white/30" : "bg-ink-300")} />
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-4 text-display-md",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 max-w-xl text-[15px] leading-relaxed",
              tone === "light" ? "text-white/55" : "text-ink-500",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
