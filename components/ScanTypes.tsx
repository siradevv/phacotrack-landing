// Endless ticker of what the AI scanner reads. The list is rendered twice
// so a move of exactly half its width loops seamlessly; the second copy is
// hidden from screen readers. With Reduce Motion it stands still.

const types = [
  "Optical biometry",
  "Immersion biometry",
  "IOL power tables",
  "Specular microscopy",
  "Autokeratometry",
  "Phaco machine summaries",
  "Printed operating lists",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {types.map((t) => (
        <li key={t} className="flex items-center">
          <span className="px-7 text-[1.25rem] font-medium tracking-[-0.015em] whitespace-nowrap text-ink sm:text-[1.5rem]">
            {t}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function ScanTypes() {
  return (
    <section aria-labelledby="scan-types" className="border-b border-line bg-surface py-10">
      <h2
        id="scan-types"
        className="mx-auto max-w-[1180px] px-6 font-mono text-[12px] tracking-[0.14em] text-ink-muted uppercase"
      >
        AI scanning reads
      </h2>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
