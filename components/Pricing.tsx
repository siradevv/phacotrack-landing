import Link from "next/link";
import Icon from "./Icon";
import { Section, SectionHeading } from "./Section";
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
  "SIA calculator and lens & formula comparison",
  "PDF case reports and password-locked backup",
  "Encrypted cloud sync across your devices",
];

export default function Pricing() {
  return (
    <Section id="pricing" tone="alt">
      <SectionHeading
        eyebrow="Pricing"
        title="Start free. Go Pro when you're ready."
        lead="Everything you need to log your cases is free. Pro is for surgeons who want the full picture."
      />

      <div className="mx-auto mt-14 grid max-w-[880px] gap-5 md:grid-cols-2">
        {/* Free */}
        <div className="flex flex-col rounded-[28px] bg-card p-8 sm:p-9">
          <h3 className="text-[1.25rem] font-semibold text-ink">Free</h3>
          <p className="mt-1 text-[15px] text-ink-muted">To log and follow your cases</p>
          <p className="mt-6 flex items-baseline gap-1.5">
            <span className="text-[3rem] leading-none font-bold tracking-[-0.03em] text-ink">$0</span>
          </p>
          <p className="mt-2 text-[15px] text-ink-muted">No account needed</p>
          <ul className="mt-8 flex-1 space-y-3.5">
            {free.map((b) => (
              <li key={b} className="flex gap-3 text-[15.5px] leading-snug text-ink">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" strokeWidth={2} />
                {b}
              </li>
            ))}
          </ul>
          <a
            href={APP_STORE_URL}
            className="mt-9 block rounded-2xl bg-surface-alt py-3.5 text-center text-[16px] font-semibold text-ink transition-colors hover:bg-line"
          >
            Download Free
          </a>
        </div>

        {/* Pro */}
        <div className="relative flex flex-col rounded-[28px] bg-card p-8 ring-2 ring-accent sm:p-9">
          <div className="flex items-center justify-between">
            <h3 className="text-[1.25rem] font-semibold text-ink">Pro</h3>
            <span className="rounded-full bg-accent/10 px-3 py-1 text-[13px] font-semibold text-accent">
              Full picture
            </span>
          </div>
          <p className="mt-1 text-[15px] text-ink-muted">Everything in Free, plus</p>
          <p className="mt-6 flex items-baseline gap-1.5">
            <span className="text-[3rem] leading-none font-bold tracking-[-0.03em] text-ink">
              {monthlyPriceLabel}
            </span>
            <span className="text-[16px] text-ink-muted">/ month</span>
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-[15px] text-ink-muted">
            or {yearlyPriceLabel} / year
            <span className="rounded-full bg-positive/10 px-2.5 py-0.5 text-[13px] font-semibold text-positive">
              Save {yearlySavingsPercent}%
            </span>
          </p>
          <ul className="mt-8 flex-1 space-y-3.5">
            {pro.map((b) => (
              <li key={b} className="flex gap-3 text-[15.5px] leading-snug text-ink">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                {b}
              </li>
            ))}
          </ul>
          <a
            href={APP_STORE_URL}
            className="mt-9 block rounded-2xl bg-accent py-3.5 text-center text-[16px] font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            Get Pro in the App
          </a>
          <p className="mt-4 text-center text-[13px] leading-relaxed text-ink-muted">
            New monthly subscribers get a 14-day free trial. Renews automatically
            until cancelled in your Apple ID settings at least 24 hours before
            renewal. By subscribing you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-ink">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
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
