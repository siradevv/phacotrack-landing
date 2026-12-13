import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import { Section, SectionHeading } from "./Section";

const small: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "clipboard",
    title: "The whole case",
    body: "Pre-op, intra-op and post-op, from Day 1 to Year 2 — risk factors, complications and phaco details included.",
  },
  {
    icon: "people",
    title: "Sample Practice",
    body: "Open 122 made-up patients to explore every screen or show a colleague. Tap Exit and your own patients come back.",
  },
  {
    icon: "export",
    title: "Export",
    body: "A spreadsheet (CSV) that opens cleanly in Excel. Pro adds PDF case reports and a password-locked backup.",
  },
  {
    icon: "calendar",
    title: "Calendar",
    body: "Surgeries and each follow-up visit on their own day in your calendar — if you want them there.",
  },
  {
    icon: "offline",
    title: "Works offline",
    body: "Logging, patients and Insights work without a signal. Only scanning and cloud sync need a connection.",
  },
  {
    icon: "faceid",
    title: "App Lock",
    body: "Lock PhacoTrack with Face ID or Touch ID. The lock covers everything on screen, sheets included.",
  },
];

export default function Features() {
  return (
    <Section id="features" tone="alt">
      <SectionHeading
        eyebrow="Features"
        title="Everything a cataract logbook should do."
        lead="Made around a real cataract list: quick on theatre days, organised between them, and honest when you review."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-2">
        {/* SIA */}
        <article className="flex flex-col overflow-hidden rounded-[28px] bg-card p-8 sm:p-10">
          <div className="flex items-center gap-3 text-accent">
            <Icon name="target" />
            <span className="text-[15px] font-semibold">SIA calculator</span>
          </div>
          <h3 className="mt-4 text-[1.5rem] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
            See what your incision really does.
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-muted">
            Vector analysis of surgically induced astigmatism for every eye: the
            average vector, the spread, and a polar plot of all your cases.
          </p>
          <div className="mt-8 flex flex-1 items-end justify-center">
            <Image
              src="/screens/sia-plot.webp"
              alt="SIA polar plot of 136 eyes with the centroid and the area holding 95% of eyes"
              width={720}
              height={700}
              loading="lazy"
              className="w-full max-w-[400px] rounded-2xl ring-1 ring-line"
            />
          </div>
        </article>

        {/* Patients */}
        <article className="flex flex-col overflow-hidden rounded-[28px] bg-card px-8 pt-8 sm:px-10 sm:pt-10">
          <div className="flex items-center gap-3 text-accent">
            <Icon name="bell" />
            <span className="text-[15px] font-semibold">Patients</span>
          </div>
          <h3 className="mt-4 text-[1.5rem] leading-tight font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
            Grouped by what needs doing.
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-muted">
            Upcoming surgeries, follow-ups due and late visits come first, with the
            planned lens and how many days late — so nobody slips through.
          </p>
          {/* Top of a phone, peeking up from the card's edge */}
          <div className="mt-8 flex flex-1 items-end justify-center">
            <div
              className="relative h-[300px] w-full max-w-[320px] overflow-hidden border-[9px] border-b-0 border-[#111113] bg-white shadow-[0_0_0_1.5px_#3a3a3e]"
              style={{ borderRadius: "46px 46px 0 0" }}
              role="img"
              aria-label="Patients list: upcoming surgeries today and follow-ups due, with planned lens and visit"
            >
              <Image
                src="/screens/patients.webp"
                alt=""
                width={660}
                height={1435}
                loading="lazy"
                className="w-full"
              />
              <div className="absolute top-[10px] left-1/2 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
            </div>
          </div>
        </article>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {small.map((f) => (
          <article key={f.title} className="flex gap-4 rounded-[24px] bg-card p-6 sm:block sm:p-7">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Icon name={f.icon} />
            </span>
            <div>
              <h3 className="text-[1.125rem] font-semibold text-ink sm:mt-5">{f.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted sm:mt-2">{f.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
