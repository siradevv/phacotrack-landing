import Link from "next/link";
import Icon from "./Icon";
import { Section, SectionHeader } from "./Section";
import { monthlyPriceLabel, yearlyPriceLabel, yearlySavingsPercent } from "@/lib/pricing";
import { APP_STORE_URL } from "@/lib/links";

// Checked against app 1.3: FeatureGate (cases, scans, PDF/backup, sync),
// Insights' Pro-gated detail screens, the paywall, and the free CSV export.
const free = [
  "Keep up to 100 cases at a time",
  "5 AI scans a day with a free Apple sign-in (3 to try without one)",
  "Insights summary for all six areas",
  "Spreadsheet (CSV) export",
  "Follow-up reminders, calendar and App Lock",
];

const pro = [
  "Unlimited cases",
  "More AI scans every day",
  "Every Insights detail screen, chart and benchmark",
  "SIA analysis and lens & formula comparison",
  "PDF case reports and password-locked backup",
  "Cloud sync across your devices, patient details encrypted",
];

export default function Pricing() {
  return (
    <Section id="pricing" tone="alt" labelledBy="pricing-title">
      <SectionHeader
        index="05"
        label="Pricing"
        id="pricing-title"
        title="Start free. Go Pro when you're ready."
        lead="Everything you need to log and follow your cases is free. Pro is for surgeons who want the full picture."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-2">
        {/* Free */}
        <div data-reveal className="flex flex-col rounded-[28px] bg-card p-8 ring-1 ring-line sm:p-10">
          <div className="flex items-baseline justify-between">
            <h3 className="text-[1.375rem] font-semibold tracking-[-0.01em] text-ink">Free</h3>
            <span className="font-mono text-[11.5px] tracking-[0.1em] text-ink-muted uppercase">No account needed</span>
          </div>
          <p className="mt-8 text-[3.5rem] leading-none font-semibold tracking-[-0.04em] text-ink">$0</p>
          <p className="mt-2 text-[15px] text-ink-muted">To log and follow your cases</p>
          <ul className="mt-9 flex-1 divide-y divide-line border-t border-line">
            {free.map((b) => (
              <li key={b} className="flex gap-3 py-3.5 text-[15.5px] leading-snug text-ink">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" strokeWidth={2} />
                {b}
              </li>
            ))}
          </ul>
          <a
            href={APP_STORE_URL}
            className="mt-9 block rounded-full bg-surface-alt py-3.5 text-center text-[16px] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-line"
          >
            Download Free
          </a>
        </div>

        {/* Pro */}
        <div
          data-reveal
          style={{ ["--d" as string]: "120ms" }}
          className="relative flex flex-col overflow-hidden rounded-[28px] bg-night p-8 text-white ring-1 ring-white/10 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(42,123,224,0.45),transparent)]"
          />
          <div className="relative flex items-baseline justify-between">
            <h3 className="text-[1.375rem] font-semibold tracking-[-0.01em]">Pro</h3>
            <span className="font-mono text-[11.5px] tracking-[0.1em] text-accent-bright uppercase">The full picture</span>
          </div>
          <p className="relative mt-8 flex items-baseline gap-2">
            <span className="text-[3.5rem] leading-none font-semibold tracking-[-0.04em]">{monthlyPriceLabel}</span>
            <span className="text-[16px] text-white/60">/ month</span>
          </p>
          <p className="relative mt-2 flex flex-wrap items-center gap-2 text-[15px] text-white/60">
            or {yearlyPriceLabel} / year
            <span className="rounded-full bg-[#30d158]/15 px-2.5 py-0.5 text-[12.5px] font-semibold text-[#30d158]">
              Save {yearlySavingsPercent}%
            </span>
          </p>
          <ul className="relative mt-9 flex-1 divide-y divide-white/10 border-t border-white/10">
            {pro.map((b) => (
              <li key={b} className="flex gap-3 py-3.5 text-[15.5px] leading-snug">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent-bright" strokeWidth={2} />
                {b}
              </li>
            ))}
          </ul>
          <a
            href={APP_STORE_URL}
            className="relative mt-9 block rounded-full bg-white py-3.5 text-center text-[16px] font-semibold text-night transition-colors hover:bg-white/85"
          >
            Get Pro in the App
          </a>
          <p className="relative mt-4 text-center text-[12.5px] leading-relaxed text-white/50">
            New monthly subscribers get a 14-day free trial. Renews automatically until cancelled in your
            Apple ID settings at least 24 hours before renewal. By subscribing you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-white">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      <p className="mt-8 text-center text-[14px] text-ink-muted">
        Prices in US dollars. The App Store shows the price for your country.
      </p>
    </Section>
  );
}
