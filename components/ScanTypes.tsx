// Thin strip under the hero: what the AI scanner reads.

const types = [
  "Optical biometry",
  "Immersion biometry",
  "IOL power tables",
  "Specular microscopy",
  "Autokeratometry",
  "Phaco summaries",
  "Operating lists",
];

export default function ScanTypes() {
  return (
    <section aria-labelledby="scan-types" className="border-y border-line bg-surface-alt">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-4 px-6 py-8 lg:flex-row lg:gap-8">
        <h2
          id="scan-types"
          className="shrink-0 text-[13px] font-semibold tracking-[0.08em] text-ink-muted uppercase"
        >
          AI scanning reads
        </h2>
        <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {types.map((t) => (
            <li
              key={t}
              className="rounded-full border border-line bg-card px-3.5 py-1.5 text-[14px] text-ink"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
