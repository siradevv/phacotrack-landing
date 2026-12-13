import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import { Section, SectionHeading } from "./Section";

// Every line here must match the Privacy Policy and the app (1.3).
const points: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "device",
    title: "No account? Nothing leaves your iPhone.",
    body: "Without an account, your cases are stored only on your iPhone and are never uploaded to our server.",
  },
  {
    icon: "lock",
    title: "Encrypted before it syncs.",
    body: "With Pro cloud sync, name, hospital number and date of birth are encrypted on your iPhone (AES-256-GCM) with a key tied to your Apple account. Our server holds only the encrypted copy of those details.",
  },
  {
    icon: "photo",
    title: "Scan photos aren't kept.",
    body: "A scan sends only the photo of the printout, with no patient details attached, and we don't store it.",
  },
  {
    icon: "nosale",
    title: "No ads. No selling of data.",
    body: "PhacoTrack is paid for by Pro subscriptions — not by advertising or data.",
  },
];

export default function Privacy() {
  return (
    <Section id="privacy">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Privacy"
            title="Your patients stay yours."
            lead="Patient details are sensitive, and PhacoTrack is built that way from the start: local first, encrypted when it syncs, and nothing kept that it doesn't need."
          />
          <Link
            href="/privacy"
            className="mt-7 inline-flex items-center gap-1.5 text-[16px] font-medium text-accent hover:underline hover:underline-offset-4"
          >
            Read the Privacy Policy
            <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {points.map((p) => (
            <li key={p.title} className="flex gap-5 py-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Icon name={p.icon} />
              </span>
              <div>
                <h3 className="text-[1.125rem] font-semibold text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
