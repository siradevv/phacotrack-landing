import Phone from "./Phone";
import Icon from "./Icon";
import { Section, SectionHeader } from "./Section";
import ScrollStory, { type StoryStep } from "./motion/ScrollStory";

const steps: StoryStep[] = [
  {
    key: "scan",
    label: "Step 01 — Scan",
    title: "Photograph the printout. The case fills itself in.",
    body: "Point your iPhone at a biometry printout: patient, hospital number, eye, and both eyes' biometry with the IOL power tables arrive in the case — no retyping.",
    points: [
      "Also reads cell counts, autokeratometry, phaco summaries and operating lists",
      "Every value stays editable — nothing is saved until you tap Save",
      "Your usual lens, formula and technique are already filled in",
    ],
    visual: <ScanIllustration />,
  },
  {
    key: "operate",
    label: "Step 02 — Operate & follow up",
    title: "Today's list, a theatre timer, and nobody lost to follow-up.",
    body: "Home shows today's patients with the planned lens, and every follow-up due today or overdue. Tap one for a short entry screen.",
    points: [
      "A large operation timer you can read across the theatre — also on the lock screen",
      "Day 1, Week 1, Month 1 and later visits, on the days you choose",
      "An optional morning reminder: a count only, never patient names",
    ],
    visual: (
      <div className="flex items-start justify-center gap-6">
        <Phone
          src="/screens/today.webp"
          alt="Home: three surgeries today with planned lens powers, and three follow-ups due"
          size="sm"
        />
        <Phone
          src="/screens/timer.webp"
          alt="Today's Surgery: the current patient with a large running operation timer"
          size="sm"
          className="mt-14 hidden sm:block"
        />
      </div>
    ),
  },
  {
    key: "outcomes",
    label: "Step 03 — Outcomes",
    title: "Your results build up as you work.",
    body: "Insights turns your cases into the numbers that matter. Tap any number to see the patients behind it.",
    points: [
      "Prediction error, and how close each eye lands to target",
      "Visual acuity, complications, phaco energy and cell loss",
      "SIA, follow-up coverage and lens-by-lens comparison",
    ],
    visual: (
      <div className="flex items-start justify-center gap-6">
        <Phone
          src="/screens/refractive.webp"
          alt="Refractive Outcomes: 80% within ±0.50 D, 92% within ±1.00 D, and the error distribution"
          size="sm"
        />
        <Phone
          src="/screens/sia.webp"
          alt="SIA Analysis: alignment with the incision and a polar plot of every eye"
          size="sm"
          className="mt-14 hidden sm:block"
        />
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-title">
      <SectionHeader
        index="01"
        label="How it works"
        id="how-title"
        title="From printout to outcome, on your iPhone."
        lead="PhacoTrack follows each eye from the biometry printout to the Month 1 refraction — so your audit writes itself while you work."
      />
      <div className="mt-20 lg:mt-12">
        <ScrollStory steps={steps} />
      </div>
    </Section>
  );
}

// Step 1 visual: a printed biometry sheet under a moving scan line, and the
// case the app makes from it. All values are made up.
function ScanIllustration() {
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
      className="relative mx-auto w-full max-w-[460px] sm:h-[470px]"
    >
      {/* Printout */}
      <div
        aria-hidden="true"
        className="relative mx-2 w-[86%] -rotate-[3deg] rounded-md bg-[#fbfaf7] p-5 font-mono text-[11px] leading-[1.7] text-[#2b2b2b] shadow-[0_30px_60px_-24px_rgba(16,24,40,0.45),0_0_0_1px_rgba(0,0,0,0.06)] sm:absolute sm:top-0 sm:left-0 sm:mx-0 sm:w-[78%] sm:-rotate-[4deg] sm:text-[11.5px]"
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
        <div className="mt-3 border-t border-dashed border-[#bdbdbd] pt-2 text-[#777]">Barrett Universal II</div>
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

        {/* scan line */}
        <div className="scan-line pointer-events-none absolute inset-x-0 h-10 -translate-y-1/2">
          <div className="absolute inset-x-0 top-1/2 h-[2px] bg-accent shadow-[0_0_18px_4px_rgba(42,123,224,0.55)]" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-accent/15" />
        </div>

        {/* scan frame corners */}
        <span className="absolute -top-2 -left-2 h-7 w-7 rounded-tl-xl border-t-[3px] border-l-[3px] border-accent" />
        <span className="absolute -top-2 -right-2 h-7 w-7 rounded-tr-xl border-t-[3px] border-r-[3px] border-accent" />
        <span className="absolute -bottom-2 -left-2 h-7 w-7 rounded-bl-xl border-b-[3px] border-l-[3px] border-accent" />
        <span className="absolute -right-2 -bottom-2 h-7 w-7 rounded-br-xl border-r-[3px] border-b-[3px] border-accent" />
      </div>

      {/* The new case */}
      <div
        aria-hidden="true"
        data-animate
        className="relative z-10 -mt-14 ml-auto w-[84%] rounded-[22px] bg-card p-5 shadow-[0_40px_80px_-30px_rgba(16,24,40,0.5),0_0_0_1px_var(--color-line)] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[68%]"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold whitespace-nowrap text-ink">New Case</span>
          <span className="flex items-center gap-1 rounded-full bg-positive/10 px-2 py-0.5 text-[12px] font-medium whitespace-nowrap text-positive">
            <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
            Filled from scan
          </span>
        </div>
        <dl className="mt-3 divide-y divide-line">
          {filled.map(([k, v], i) => (
            <div
              key={k}
              data-reveal="fade"
              style={{ ["--d" as string]: `${250 + i * 140}ms` }}
              className="flex items-center justify-between py-2 text-[13.5px]"
            >
              <dt className="text-ink-muted">{k}</dt>
              <dd className="font-medium text-ink tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 rounded-xl bg-accent py-2.5 text-center text-[14px] font-semibold text-white">Save</div>
      </div>
    </div>
  );
}
