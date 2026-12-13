// Shared section shell and heading so every section has the same rhythm.

export function Section({
  id,
  children,
  className = "",
  tone = "plain",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "plain" | "alt";
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-24 lg:py-32 ${tone === "alt" ? "bg-surface-alt" : ""} ${className}`}
    >
      <div className="mx-auto max-w-[1120px] px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "center" | "left";
  /** id for aria-labelledby on the parent section. */
  id?: string;
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-[720px] text-center" : "max-w-[620px]"}>
      {eyebrow && (
        <p className="mb-3 text-[15px] font-semibold text-accent">{eyebrow}</p>
      )}
      <h2
        id={id}
        className="text-[2rem] leading-[1.1] font-bold tracking-[-0.025em] text-balance text-ink sm:text-[2.5rem] lg:text-[3rem]"
      >
        {title}
      </h2>
      {lead && (
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-pretty text-ink-muted sm:text-[1.1875rem]">
          {lead}
        </p>
      )}
    </div>
  );
}
