import Phone from "./Phone";
import Icon, { type IconName } from "./Icon";
import { Section, SectionHeading } from "./Section";

type Step = {
  n: string;
  icon: IconName;
  title: string;
  body: string;
  points: string[];
  visual: React.ReactNode;
};

const steps: Step[] = [
  {
    n: "1",
    icon: "scan",
    title: "Scan the printout",
    body: "Photograph a biometry printout and the case fills itself in — patient, hospital number, eye, and both eyes' biometry with the IOL power tables.",
    points: [
      "Also reads cell counts, autokeratometry, phaco summaries and operating lists",
      "Every value stays editable; nothing is saved until you tap Save",
      "Your usual lens, formula and technique are filled in for you",
    ],
    visual: <ScanIllustration />,
  },
  {
    n: "2",
    icon: "timer",
    title: "Operate and follow up",
    body: "Home shows today's patients with the planned lens, and the follow-ups due today or overdue. Tap one for a short entry screen.",
    points: [
      "A large surgery timer you can read across the theatre — also on the lock screen",
      "Day 1, Week 1, Month 1 and later visits, on the days you choose",
      "Optional morning reminder: a count only, never patient names",
    ],
    visual: (
      <div className="flex items-start justify-center gap-5 sm:gap-7">
        <Phone
          src="/screens/today.webp"
          alt="Home: three surgeries scheduled today with planned lens powers, Enter Surgery, and three follow-ups due"
        />
        <Phone
          src="/screens/timer.webp"
          alt="Today's Surgery: the current patient with a large running operation timer"
          className="mt-14 hidden sm:block"
        />
      </div>
    ),
  },
  {
    n: "3",
    icon: "chart",
    title: "See your outcomes",
    body: "Insights turns your cases into the numbers that matter — and tap any number to see the patients behind it.",
    points: [
      "Prediction error and how close you land to target",
      "Visual acuity, complications, phaco energy and cell loss",
      "SIA, follow-up coverage, and lens-by-lens comparison",
    ],
    visual: (
      <div className="flex items-start justify-center gap-5 sm:gap-7">
        <Phone
          src="/screens/insights.webp"
          alt="Insights hub: practice overview, refractive outcomes, visual outcomes and safety"
        />
        <Phone
          src="/screens/refractive.webp"
          alt="Refractive Outcomes: 80% within ±0.50 D, 92% within ±1.00 D, and the error distribution"
          className="mt-14 hidden sm:block"
        />
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="From printout to outcome, on your iPhone."
        lead="PhacoTrack follows each eye from the biometry printout to the Month 1 refraction — so your results build up as you work, not in a spreadsheet at the end of the year."
      />

      <ol className="mt-16 space-y-24 sm:mt-20 lg:space-y-32">
        {steps.map((s, i) => (
          <li
            key={s.n}
            className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="mx-auto max-w-[520px] lg:mx-0">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon name={s.icon} />
                </span>
                <span className="text-[15px] font-semibold text-accent">Step {s.n}</span>
              </div>
              <h3 className="mt-5 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[2.125rem]">
                {s.title}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted sm:text-[1.125rem]">
                {s.body}
              </p>
              <ul className="mt-6 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[16px] leading-snug text-ink">
                    <Icon
                      name="check"
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      strokeWidth={2}
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>{s.visual}</div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

// Step 1 visual: a printed biometry sheet in a scan frame, and the case the
// app makes from it. Values are made up.
function ScanIllustration() {
  // [label, right eye, left eye, right axis, left axis]
  const rows: [string, string, string, string?, string?][] = [
    ["AL", "23.45 mm", "23.38 mm"],
    ["K1", "43.25 D", "43.50 D", "178°", "4°"],
    ["K2", "44.00 D", "44.12 D", "88°", "94°"],
    ["ACD", "3.12 mm", "3.08 mm"],
    ["LT", "4.51 mm", "4.47 mm"],
  ];
  const filled: [string, string][] = [
    ["Patient", "Sample Patient"],
    ["HN", "1234567"],
    ["Eye", "RE"],
    ["AL", "23.45 mm"],
    ["K1 / K2", "43.25 / 44.00 D"],
    ["ACD", "3.12 mm"],
  ];

  return (
    <div
      role="img"
      aria-label="A biometry printout being scanned, and the new case filled in from it: patient, hospital number, eye, axial length, keratometry and ACD"
      className="relative mx-auto w-full max-w-[480px] sm:h-[480px]"
    >
      {/* Printout */}
      <div
        aria-hidden="true"
        className="relative mx-2 w-[86%] -rotate-[3deg] rounded-md bg-[#fbfaf7] p-5 font-mono text-[11px] leading-[1.7] text-[#2b2b2b] shadow-[0_24px_50px_-20px_rgba(16,24,40,0.35),0_0_0_1px_rgba(0,0,0,0.06)] sm:absolute sm:top-0 sm:left-0 sm:mx-0 sm:w-[78%] sm:-rotate-[4deg] sm:text-[11.5px]"
      >
        <div className="flex justify-between border-b border-dashed border-[#bdbdbd] pb-2 text-[9.5px] tracking-wider sm:text-[10.5px]">
          <span>OPTICAL BIOMETRY</span>
          <span>13 DEC 2026</span>
        </div>
        <div className="mt-2 grid grid-cols-[3.2em_1fr_1fr] gap-x-2 text-[#777]">
          <span />
          <span>OD (right)</span>
          <span>OS (left)</span>
        </div>
        {rows.map(([k, r, l, ra, la]) => (
          <div key={k} className="grid grid-cols-[3.2em_1fr_1fr] gap-x-2">
            <span className="text-[#777]">{k}</span>
            <span>
              {r}
              {ra && <span className="hidden sm:inline"> @ {ra}</span>}
            </span>
            <span>
              {l}
              {la && <span className="hidden sm:inline"> @ {la}</span>}
            </span>
          </div>
        ))}
        <div className="mt-3 border-t border-dashed border-[#bdbdbd] pt-2 text-[#777]">
          Barrett Universal II
        </div>
        {[
          ["21.5", "-0.62"],
          ["22.0", "-0.28"],
          ["22.5", "+0.06"],
        ].map(([p, r]) => (
          <div key={p} className="grid grid-cols-[3.2em_1fr] gap-x-2">
            <span>{p}</span>
            <span>{r}</span>
          </div>
        ))}

        {/* Scan frame corners */}
        <span className="absolute -top-2 -left-2 h-7 w-7 rounded-tl-xl border-t-[3px] border-l-[3px] border-accent" />
        <span className="absolute -top-2 -right-2 h-7 w-7 rounded-tr-xl border-t-[3px] border-r-[3px] border-accent" />
        <span className="absolute -bottom-2 -left-2 h-7 w-7 rounded-bl-xl border-b-[3px] border-l-[3px] border-accent" />
        <span className="absolute -right-2 -bottom-2 h-7 w-7 rounded-br-xl border-r-[3px] border-b-[3px] border-accent" />
      </div>

      {/* The new case */}
      <div
        aria-hidden="true"
        className="relative z-10 -mt-14 ml-auto w-[84%] rounded-[20px] bg-card p-5 shadow-[0_30px_60px_-24px_rgba(16,24,40,0.40),0_0_0_1px_var(--color-line)] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[68%]"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold whitespace-nowrap text-ink">New Case</span>
          <span className="flex items-center gap-1 rounded-full bg-positive/10 px-2 py-0.5 text-[12px] font-medium whitespace-nowrap text-positive">
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
            Filled from scan
          </span>
        </div>
        <dl className="mt-3 divide-y divide-line">
          {filled.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-2 text-[13.5px]">
              <dt className="text-ink-muted">{k}</dt>
              <dd className="font-medium text-ink tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 rounded-xl bg-accent py-2.5 text-center text-[14px] font-semibold text-white">
          Save
        </div>
      </div>
    </div>
  );
}
