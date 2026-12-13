import Link from "next/link";
import Icon from "./Icon";
import CipherText from "./motion/CipherText";
import { Section, SectionHeader } from "./Section";

// Every line here must match the Privacy Policy and the app (1.3).
const points = [
  {
    title: "No account? Nothing leaves your iPhone.",
    body: "Without an account, your cases are stored only on your iPhone and never reach our server.",
  },
  {
    title: "Scan photos aren't kept.",
    body: "A scan sends only the photo of the printout, with no patient details attached, and we don't store it.",
  },
  {
    title: "No ads. No selling of data.",
    body: "PhacoTrack is paid for by Pro subscriptions — not by advertising or data.",
  },
];

const fields = [
  { k: "Name", plain: "Sample Patient", cipher: "q7Rf2LxP0aZ9Kw" },
  { k: "HN", plain: "1234567", cipher: "Vb8eT1mQ" },
  { k: "Date of birth", plain: "12 Mar 1951", cipher: "J4nZy0cWs6h" },
];

export default function Privacy() {
  return (
    <Section id="privacy" labelledBy="privacy-title">
      <SectionHeader
        index="04"
        label="Privacy"
        id="privacy-title"
        title="Your patients stay yours."
        lead="Local first, encrypted when it syncs, and nothing kept that isn't needed. Patient details are sensitive — PhacoTrack is built that way from the start."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        {/* Encryption demo */}
        <div data-reveal className="overflow-hidden rounded-[28px] bg-night p-6 text-white ring-1 ring-white/10 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-white/55 uppercase">With Pro cloud sync</p>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-white/80">
              <Icon name="lock" className="h-3.5 w-3.5" strokeWidth={2} />
              AES-256-GCM
            </span>
          </div>

          <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-[20px] bg-white/[0.05] p-5 ring-1 ring-white/10">
              <p className="flex items-center gap-2 text-[13px] text-white/60">
                <Icon name="device" className="h-4 w-4" />
                On your iPhone
              </p>
              <dl className="mt-4 space-y-3">
                {fields.map((f) => (
                  <div key={f.k}>
                    <dt className="font-mono text-[10.5px] tracking-[0.1em] text-white/40 uppercase">{f.k}</dt>
                    <dd className="mt-0.5 text-[15px] font-medium">{f.plain}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex items-center justify-center text-accent-bright" aria-hidden="true">
              <Icon name="arrow" className="h-6 w-6 rotate-90 sm:rotate-0" strokeWidth={1.8} />
            </div>

            <div className="rounded-[20px] bg-white/[0.05] p-5 ring-1 ring-white/10">
              <p className="flex items-center gap-2 text-[13px] text-white/60">
                <Icon name="lock" className="h-4 w-4" />
                On our server
              </p>
              <dl className="mt-4 space-y-3">
                {fields.map((f, i) => (
                  <div key={f.k}>
                    <dt className="font-mono text-[10.5px] tracking-[0.1em] text-white/40 uppercase">{f.k}</dt>
                    <dd className="mt-0.5 truncate text-[15px] text-accent-bright">
                      <CipherText plain={f.plain} cipher={f.cipher} offset={i * 180} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="mt-8 text-[14px] leading-relaxed text-white/60">
            Name, hospital number and date of birth are encrypted on your iPhone with a key tied to your
            Apple account, before anything is uploaded. Our server holds only the encrypted copy of those
            details.
          </p>
        </div>

        {/* Points */}
        <div className="flex flex-col">
          <ul className="flex-1 divide-y divide-line border-y border-line">
            {points.map((p, i) => (
              <li key={p.title} data-reveal style={{ ["--d" as string]: `${120 + i * 100}ms` }} className="py-7">
                <h3 className="text-[1.125rem] font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[15.5px] leading-relaxed text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/privacy"
            className="group mt-7 inline-flex items-center gap-2 text-[16px] font-medium text-accent"
          >
            Read the Privacy Policy
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </Section>
  );
}
