import { SectionHeader } from "./Section";

// Animated charts built from the app's Sample Practice (166 made-up eyes
// with a Month 1 refraction): the same bins and totals the app's Refractive
// Outcomes screen shows. The standards and sources are the ones the app's
// InsightsBenchmarks.swift uses.

// Prediction error bins, myopic → hyperopic (dioptres), Sample Practice.
const bins = [
  { label: "< −1.00", n: 4 },
  { label: "−1.00", n: 1 },
  { label: "−0.75", n: 9 },
  { label: "−0.50", n: 14 },
  { label: "±0.25", n: 101, centre: true },
  { label: "+0.50", n: 18 },
  { label: "+0.75", n: 8 },
  { label: "+1.00", n: 2 },
  { label: "> +1.00", n: 9 },
];
const MAX = 101;

const standards = [
  {
    name: "Within ±0.50 D",
    value: 80,
    standard: 55,
    standardLabel: "55%",
    source: "RCOphth standard · Gale et al., Eye 2009",
  },
  {
    name: "Within ±1.00 D",
    value: 92,
    standard: 85,
    standardLabel: "85%",
    source: "RCOphth standard · Gale et al., Eye 2009",
  },
  {
    name: "BCVA 6/12 or better",
    value: 92,
    standard: 90,
    standardLabel: "90–95%",
    source: "RCOphth Commissioning Guidance 2015",
  },
];

export default function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="relative overflow-hidden bg-night text-white">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(black,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="absolute top-[30%] left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(42,123,224,0.22),transparent)]"
      />

      <div className="relative mx-auto max-w-[1180px] px-6 py-24 sm:py-28 lg:py-36">
        <SectionHeader
          dark
          index="02"
          label="Outcomes"
          id="outcomes-title"
          title={
            <>
              Measured against the evidence,{" "}
              <span className="text-gradient">not against hope.</span>
            </>
          }
          lead="Insights compares your eyes with published audit standards. Only a sourced standard gets a colour — everything else is shown plainly, so a number never looks better than the evidence allows."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* Histogram */}
          <figure
            data-animate
            className="rounded-[28px] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-9"
            aria-labelledby="hist-caption"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="font-mono text-[11.5px] tracking-[0.12em] text-white/55 uppercase">
                Prediction error · Month 1
              </p>
              <p className="text-[13px] text-white/45">166 eyes</p>
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span data-count="80" className="text-[4.5rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                80
              </span>
              <span className="pb-2 text-[1.75rem] font-semibold">%</span>
              <span className="pb-3 pl-2 text-[15px] text-white/60">within ±0.50 D</span>
            </div>

            {/* bars */}
            <div className="relative mt-10" aria-hidden="true">
              <div className="flex h-[220px] items-end gap-[6px] sm:h-[260px] sm:gap-2.5">
                {bins.map((b, i) => (
                  <div key={b.label} className="flex h-full flex-1 flex-col justify-end">
                    <span
                      className={`mb-2 text-center text-[11px] tabular-nums ${b.centre ? "text-white" : "text-white/45"}`}
                    >
                      {b.n}
                    </span>
                    <div
                      data-grow-y
                      style={{
                        height: `${Math.max(2.5, (b.n / MAX) * 100)}%`,
                        ["--d" as string]: `${120 + Math.abs(i - 4) * 90}ms`,
                      }}
                      className={`rounded-t-[6px] ${
                        b.centre
                          ? "bg-gradient-to-t from-[#2a7be0] to-[#9cc6ff]"
                          : Math.abs(i - 4) === 1
                            ? "bg-[#4a91f0]/70"
                            : "bg-white/20"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-[6px] sm:gap-2.5">
                {bins.map((b) => (
                  <span
                    key={b.label}
                    className="flex-1 text-center font-mono text-[9px] whitespace-nowrap text-white/45 sm:text-[10.5px]"
                  >
                    {b.label}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex justify-between font-mono text-[10.5px] tracking-[0.1em] text-white/40 uppercase">
                <span>← Myopic</span>
                <span>Hyperopic →</span>
              </div>
            </div>
            <figcaption id="hist-caption" className="mt-6 text-[12.5px] text-white/40">
              Example from the app&apos;s Sample Practice (made-up eyes). Bars in dioptres from target.
            </figcaption>
          </figure>

          {/* Standards */}
          <div data-animate className="flex flex-col rounded-[28px] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-9">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-white/55 uppercase">Against the standard</p>
            <ul className="mt-6 flex flex-1 flex-col justify-between gap-8">
              {standards.map((s, i) => (
                <li key={s.name}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px] text-white/85">{s.name}</span>
                    <span className="text-[1.75rem] leading-none font-semibold tabular-nums">
                      <span data-count={s.value}>{s.value}</span>%
                    </span>
                  </div>
                  <div className="relative mt-3 h-2 rounded-full bg-white/10">
                    <div
                      data-grow-x
                      style={{ width: `${s.value}%`, ["--d" as string]: `${200 + i * 150}ms` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2a7be0] to-[#9cc6ff]"
                    />
                    <div
                      className="absolute -top-1.5 h-5 w-[2px] rounded bg-white"
                      style={{ left: `${s.standard}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2 flex justify-between gap-3 text-[12px] text-white/45">
                    <span>{s.source}</span>
                    <span className="whitespace-nowrap text-white/70">Standard {s.standardLabel}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[12.5px] text-white/40">Sample Practice figures. Yours appear as you log.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
