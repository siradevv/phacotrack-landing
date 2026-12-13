// Section shell and the editorial section header: a hairline rule, a small
// mono index ("01 — How it works"), then a large headline with the lead
// text set beside it on wide screens.

export function Section({
  id,
  children,
  className = "",
  tone = "plain",
  labelledBy,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "plain" | "alt";
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-24 sm:py-28 lg:py-36 ${tone === "alt" ? "bg-surface-alt" : ""} ${className}`}
    >
      <div className="mx-auto max-w-[1180px] px-6">{children}</div>
    </section>
  );
}

export function SectionHeader({
  index,
  label,
  title,
  lead,
  id,
  dark = false,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  id?: string;
  dark?: boolean;
}) {
  return (
    <header>
      <div
        data-reveal="fade"
        className={`flex items-center gap-4 border-t pt-5 font-mono text-[12px] tracking-[0.14em] uppercase ${
          dark ? "border-white/15 text-white/55" : "border-line text-ink-muted"
        }`}
      >
        <span className={dark ? "text-accent-bright" : "text-accent"}>{index}</span>
        <span>{label}</span>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2
          id={id}
          data-reveal
          className={`text-[2.4rem] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-[3.25rem] lg:text-[4rem] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p
            data-reveal
            style={{ ["--d" as string]: "120ms" }}
            className={`max-w-[30rem] text-[1.0625rem] leading-relaxed text-pretty sm:text-[1.1875rem] lg:pb-2 ${
              dark ? "text-white/65" : "text-ink-muted"
            }`}
          >
            {lead}
          </p>
        )}
      </div>
    </header>
  );
}
