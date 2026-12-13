import Image from "next/image";
import Icon from "./Icon";
import LiveTimer from "./motion/LiveTimer";
import { Section, SectionHeader } from "./Section";

// Each card shows a piece of the real app, rebuilt in HTML from the app's
// own wording and layout (names are the Sample Practice's made-up patients).

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

function Card({
  title,
  body,
  children,
  className = "",
  delay = 0,
  compact = false,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** shorter picture area, for a row of small tiles */
  compact?: boolean;
}) {
  return (
    <article
      data-reveal
      style={d(delay)}
      className={`group flex flex-col overflow-hidden rounded-[28px] bg-card ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(16,24,40,0.25)] ${className}`}
    >
      <div
        className={`relative flex flex-1 items-center justify-center overflow-hidden bg-surface-alt px-6 ${
          compact ? "py-8" : "min-h-[240px] py-10 sm:min-h-[280px]"
        }`}
      >
        {children}
      </div>
      <div className="p-7 sm:p-8">
        <h3 className="text-[1.1875rem] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        <p className="mt-2 text-[15.5px] leading-relaxed text-ink-muted">{body}</p>
      </div>
    </article>
  );
}

const followUps = [
  { name: "Wichai Kittisak", eye: "LE", pod: "POD 1", visit: "Day 1" },
  { name: "Anan Boonmee", eye: "LE", pod: "POD 7", visit: "Week 1" },
  { name: "Boonsong Chaiyaporn", eye: "LE", pod: "POD 30", visit: "Month 1" },
];

export default function Features() {
  return (
    <Section id="features" tone="alt" labelledBy="features-title">
      <SectionHeader
        index="03"
        label="Features"
        id="features-title"
        title="Everything a cataract logbook should do."
        lead="Made around a real cataract list: quick on theatre days, organised between them, and honest when you review."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Follow-ups */}
        <Card
          className="lg:col-span-2"
          title="Follow-ups that don't slip"
          body="Visits due today and overdue sit on Home, each with how many days late — and Patients is grouped by what needs doing next."
        >
          <div data-animate className="w-full max-w-[520px] rounded-[20px] bg-card p-5 shadow-[0_20px_50px_-24px_rgba(16,24,40,0.35)] ring-1 ring-line">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon name="calendar" className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <span className="text-[15px] font-semibold text-ink">3 follow-ups due today</span>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {followUps.map((f, i) => (
                <li key={f.name} data-reveal="fade" style={d(200 + i * 140)} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="text-[14.5px] font-semibold text-ink">{f.name}</p>
                    <div className="mt-1 flex gap-1.5 text-[11.5px]">
                      <span className="rounded-md bg-surface-alt px-1.5 py-0.5 text-ink-muted">{f.eye}</span>
                      <span className="rounded-md bg-surface-alt px-1.5 py-0.5 text-ink-muted">{f.pod}</span>
                      <span className="rounded-md bg-accent/10 px-1.5 py-0.5 text-accent">{f.visit}</span>
                    </div>
                  </div>
                  <span className="text-ink-muted/60">›</span>
                </li>
              ))}
              <li data-reveal="fade" style={d(640)} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">Chanida Ounjai</p>
                  <div className="mt-1 flex gap-1.5 text-[11.5px]">
                    <span className="rounded-md bg-surface-alt px-1.5 py-0.5 text-ink-muted">LE</span>
                    <span className="rounded-md bg-accent/10 px-1.5 py-0.5 text-accent">Month 1</span>
                    <span className="rounded-md bg-warning/10 px-1.5 py-0.5 font-medium text-warning">18 days late</span>
                  </div>
                </div>
                <span className="text-ink-muted/60">›</span>
              </li>
            </ul>
          </div>
        </Card>

        {/* Reminder */}
        <Card
          delay={100}
          title="A quiet morning reminder"
          body="Optional, and only on days a visit is due. It shows a count — never a patient's name on your lock screen."
        >
          <div className="w-full max-w-[300px]">
            <p className="text-center text-[44px] leading-none font-semibold tracking-[-0.03em] text-ink/80 tabular-nums">7:30</p>
            <p className="mt-1 text-center text-[12px] text-ink-muted">Monday 14 December</p>
            <div
              data-reveal="drop"
              style={d(350)}
              className="mt-6 flex items-start gap-3 rounded-[18px] bg-card/90 p-3.5 shadow-[0_18px_40px_-20px_rgba(16,24,40,0.45)] ring-1 ring-line backdrop-blur"
            >
              <Image src="/app-icon-small.png" alt="" width={36} height={36} className="rounded-[9px]" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[13.5px] font-semibold text-ink">Follow-ups today</p>
                  <p className="text-[11.5px] text-ink-muted">now</p>
                </div>
                <p className="text-[13px] leading-snug text-ink-muted">3 follow-ups are due today.</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Live Activity */}
        <Card
          delay={0}
          title="A timer on the lock screen"
          body="Start the operation timer and it stays on the lock screen and Dynamic Island, so the time is right even with the phone asleep."
        >
          <div className="w-full max-w-[320px] rounded-[26px] bg-[#111113] p-4 text-white shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[15px] font-semibold">Sample Patient</p>
                <p className="text-[11.5px] text-white/55">HN 1234567</p>
              </div>
              <span className="rounded-full bg-white/12 px-2 py-0.5 text-[11.5px] font-semibold">RE</span>
            </div>
            <div className="mt-2 flex justify-between text-[11.5px] text-white/55">
              <span>Planned IOL</span>
              <span className="text-white">+22.50 D</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[26px] font-semibold">
                <LiveTimer startSeconds={612} />
              </span>
              <span className="rounded-full bg-[#ff453a] px-3.5 py-1.5 text-[13px] font-semibold">Stop Timer</span>
            </div>
          </div>
        </Card>

        {/* SIA */}
        <Card
          delay={100}
          title="SIA, by vector"
          body="Surgically induced astigmatism for every eye: the average vector, the spread, and a polar plot of all your cases."
        >
          <Image
            src="/screens/sia-plot.webp"
            alt="SIA polar plot of 136 eyes with the centroid and the area holding 95% of eyes"
            width={720}
            height={700}
            loading="lazy"
            className="w-full max-w-[280px] rounded-2xl shadow-[0_20px_50px_-24px_rgba(16,24,40,0.35)] ring-1 ring-line transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Card>

        {/* Sample Practice */}
        <Card
          delay={200}
          title="A Sample Practice to explore"
          body="Open 122 made-up patients to try every screen or show a colleague. Tap Exit and your own patients come back."
        >
          <div className="w-full max-w-[300px] space-y-3">
            <div className="flex items-center justify-between rounded-[16px] bg-accent/10 px-4 py-3 ring-1 ring-accent/15">
              <div>
                <p className="text-[14px] font-semibold text-ink">Sample Practice</p>
                <p className="text-[12px] text-ink-muted">Made-up patients. Yours are safe.</p>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-[13px] font-semibold text-white">Exit</span>
            </div>
            <div className="grid grid-cols-2 gap-3" data-animate>
              <div className="rounded-[16px] bg-card p-4 ring-1 ring-line">
                <p className="text-[26px] leading-none font-semibold text-ink tabular-nums" data-count="122">122</p>
                <p className="mt-1 text-[12px] text-ink-muted">Patients</p>
              </div>
              <div className="rounded-[16px] bg-card p-4 ring-1 ring-line">
                <p className="text-[26px] leading-none font-semibold text-ink tabular-nums" data-count="200">200</p>
                <p className="mt-1 text-[12px] text-ink-muted">Eyes</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Export & lock */}
        <Card
          compact
          className="md:col-span-2 lg:col-span-3"
          title="Your data, your way out"
          body="Export a spreadsheet that opens cleanly in Excel — free. Pro adds PDF case reports (optionally anonymised) and a password-locked backup you can restore. Lock the app with Face ID or Touch ID, and log, browse and review without a signal."
        >
          <div className="grid w-full max-w-[860px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "export" as const, name: "Spreadsheet", meta: ".csv · Free" },
              { icon: "clipboard" as const, name: "Case report", meta: ".pdf · Pro" },
              { icon: "lock" as const, name: "Backup file", meta: "Password-locked · Pro" },
              { icon: "faceid" as const, name: "App Lock", meta: "Face ID · Touch ID" },
            ].map((f, i) => (
              <div
                key={f.name}
                data-reveal
                style={d(150 + i * 110)}
                className="flex items-center gap-3 rounded-[18px] bg-card p-4 ring-1 ring-line"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">{f.name}</p>
                  <p className="text-[12.5px] text-ink-muted">{f.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}
