import Phone from "./Phone";
import AppStoreBadge from "./AppStoreBadge";
import Icon from "./Icon";
import PlacidoRings from "./PlacidoRings";
import LiveTimer from "./motion/LiveTimer";
import { MIN_IOS } from "@/lib/links";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-night text-white">
      {/* texture + glow */}
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_70%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="intro-fade absolute top-[-10%] right-[-25%] h-[1000px] w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgba(42,123,224,0.38),rgba(42,123,224,0.08)_55%,transparent)] lg:right-[-12%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night"
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-6 px-6 pt-28 pb-16 sm:pt-32 lg:min-h-[min(100svh,980px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pt-28 lg:pb-24">
        {/* Words */}
        <div className="relative z-10">
          <p
            className="intro-fade font-mono text-[12px] tracking-[0.16em] text-white/55 uppercase"
            style={d(0)}
          >
            PhacoTrack 1.3 <span className="text-white/25">/</span> For cataract surgeons
          </p>

          <h1 className="mt-6 text-[3.1rem] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-[4.6rem] lg:text-[5.4rem]">
            <span className="line-mask">
              <span style={d(80)}>Know your</span>
            </span>
            <span className="line-mask">
              <span style={d(160)}>numbers.</span>
            </span>
            <span className="line-mask">
              <span className="text-gradient" style={d(260)}>
                Improve your
              </span>
            </span>
            <span className="line-mask">
              <span className="text-gradient" style={d(340)}>
                surgery.
              </span>
            </span>
          </h1>

          <p
            className="intro-rise mt-8 max-w-[33rem] text-[1.125rem] leading-relaxed text-pretty text-white/65 sm:text-[1.25rem]"
            style={d(480)}
          >
            The cataract case logbook that turns every eye you operate on into
            outcomes — refraction, vision, SIA and complications — measured
            against published standards. Built by a practising cataract surgeon.
          </p>

          <div className="intro-rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4" style={d(600)}>
            <AppStoreBadge height={54} priority />
            <a
              href="#how-it-works"
              className="group inline-flex items-center gap-2 text-[16px] font-medium text-white/85 transition-colors hover:text-white"
            >
              See how it works
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-transform group-hover:translate-x-0.5">
                <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </a>
          </div>

          <ul
            className="intro-fade mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] tracking-[0.08em] text-white/50 uppercase"
            style={d(800)}
          >
            <li>Free to download</li>
            <li>No account needed</li>
            <li>iOS {MIN_IOS}+</li>
          </ul>
        </div>

        {/* Device + rings + live cards */}
        <div className="relative mx-auto h-[540px] w-full max-w-[460px] sm:h-[660px] lg:h-[720px] lg:max-w-none">
          <PlacidoRings className="intro-fade absolute top-1/2 left-1/2 w-[820px] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[980px]" />

          <div className="absolute inset-0 flex items-center justify-center" data-parallax="0.06">
            <div className="intro-rise" style={d(250)}>
              <Phone
                src="/screens/insights.webp"
                alt="PhacoTrack Insights: practice overview, refractive outcomes and visual outcomes"
                size="lg"
                priority
              />
            </div>
          </div>

          {/* card: accuracy */}
          <div className="intro-pop absolute top-[12%] left-0 sm:left-[2%] lg:left-[-2%]" style={d(950)}>
            <div className="float" style={{ ["--t" as string]: "7s" }}>
              <div className="w-[176px] rounded-2xl bg-[#161a22]/90 p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/15 backdrop-blur-xl sm:w-[200px]">
                <p className="font-mono text-[10.5px] tracking-[0.1em] text-white/55 uppercase">Within ±0.50 D</p>
                <p className="mt-1 text-[2rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">80%</p>
                <div className="relative mt-3 h-1.5 rounded-full bg-white/10">
                  <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-[#2a7be0] to-[#9cc6ff]" />
                  <div className="absolute -top-1 left-[55%] h-3.5 w-px bg-white/70" />
                </div>
                <p className="mt-2 text-[11px] text-white/50">Standard 55% · RCOphth</p>
              </div>
            </div>
          </div>

          {/* card: reminder */}
          <div className="intro-pop absolute top-[44%] right-0 sm:right-[0%] lg:right-[-4%]" style={d(1100)}>
            <div className="float" style={{ ["--t" as string]: "8s", ["--fd" as string]: "-2s" }}>
              <div className="flex w-[210px] items-start gap-3 rounded-2xl bg-[#161a22]/90 p-3.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/15 backdrop-blur-xl sm:w-[236px]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-white">
                  <Icon name="bell" className="h-4.5 w-4.5" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold">Follow-ups today</p>
                  <p className="text-[12.5px] leading-snug text-white/65">3 follow-ups are due today.</p>
                </div>
              </div>
            </div>
          </div>

          {/* card: timer */}
          <div className="intro-pop absolute bottom-[10%] left-[4%] sm:left-[6%] lg:left-[2%]" style={d(1250)}>
            <div className="float" style={{ ["--t" as string]: "6.5s", ["--fd" as string]: "-4s" }}>
              <div className="flex items-center gap-3 rounded-full bg-[#111318]/95 py-2 pr-4 pl-2.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/15 backdrop-blur-xl">
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#ff453a]/20">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff453a]" />
                </span>
                <div className="leading-tight">
                  <p className="font-mono text-[10px] tracking-[0.1em] text-white/50 uppercase">Operation time</p>
                  <p className="text-[17px] font-semibold">
                    <LiveTimer />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="relative px-6 pb-6 text-center font-mono text-[10.5px] tracking-[0.08em] text-white/30 uppercase">
        Screens show the app&apos;s Sample Practice — made-up patients
      </p>
    </section>
  );
}
