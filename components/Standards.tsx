// The published standards Insights judges against — the same figures and
// sources as the app's InsightsBenchmarks.swift (only sourced standards get
// a colour in the app).

const standards = [
  {
    value: "55%",
    label: "of eyes within ±0.50 D of target",
    source: "RCOphth standard · Gale et al., Eye 2009",
  },
  {
    value: "85%",
    label: "of eyes within ±1.00 D of target",
    source: "RCOphth standard · Gale et al., Eye 2009",
  },
  {
    value: "90–95%",
    label: "of eyes seeing 6/12 (20/40) or better with correction",
    source: "RCOphth Commissioning Guidance, 2015",
  },
];

export default function Standards() {
  return (
    <section aria-labelledby="standards-title" className="bg-band text-white">
      <div className="mx-auto max-w-[1120px] px-6 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="mb-3 text-[15px] font-semibold text-[#6aa6f5]">Published standards</p>
          <h2
            id="standards-title"
            className="text-[2rem] leading-[1.1] font-bold tracking-[-0.025em] text-balance sm:text-[2.5rem] lg:text-[3rem]"
          >
            Your results, measured against the evidence.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-pretty text-white/70 sm:text-[1.1875rem]">
            Insights compares your eyes with published audit standards. Only a
            sourced standard gets a colour — everything else is shown plainly, so
            a number never looks better or worse than the evidence allows.
          </p>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-3">
          {standards.map((s) => (
            <div key={s.value} className="flex flex-col bg-band p-8 text-center sm:p-10">
              <dt className="order-2 mt-3 text-[16px] leading-snug text-white/85">{s.label}</dt>
              <dd className="order-1 text-[3rem] leading-none font-bold tracking-[-0.03em] tabular-nums sm:text-[3.5rem]">
                {s.value}
              </dd>
              <dd className="order-3 mt-4 text-[13px] text-white/55">{s.source}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
