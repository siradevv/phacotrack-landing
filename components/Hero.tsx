import Phone from "./Phone";
import AppStoreBadge from "./AppStoreBadge";
import Icon from "./Icon";
import { MIN_IOS } from "@/lib/links";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft brand glow behind the phones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] left-1/2 h-[760px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_18%,transparent),transparent)]"
      />

      <div className="relative mx-auto max-w-[1120px] px-6 pt-28 text-center sm:pt-32 lg:pt-40">
        <a
          href="#how-it-works"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-card/70 py-1 pr-3 pl-1 text-[13px] text-ink-muted backdrop-blur transition-colors hover:border-accent/40 hover:text-ink sm:text-[14px]"
        >
          <span className="rounded-full bg-accent/10 px-2 py-0.5 font-semibold text-accent">
            New in 1.3
          </span>
          Scan a printout to start a case
          <Icon
            name="arrow"
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </a>

        <h1 className="mx-auto mt-7 max-w-[15ch] text-[2.75rem] leading-[1.03] font-bold tracking-[-0.035em] text-balance text-ink sm:max-w-none sm:text-[4rem] lg:text-[5.25rem]">
          Know your numbers.
          <br className="hidden sm:block" />{" "}
          <span className="text-accent">Improve your surgery.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[40rem] text-[1.125rem] leading-relaxed text-pretty text-ink-muted sm:text-[1.3125rem]">
          The cataract case logbook that shows you your own outcomes — refraction,
          vision, SIA and complications — measured against published standards.
          Built by a practising cataract surgeon.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <AppStoreBadge height={52} priority />
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-1.5 px-2 py-2 text-[17px] font-medium text-accent hover:underline hover:underline-offset-4"
          >
            See how it works
            <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[14px] text-ink-muted">
          {["Free to download", "No account needed", `iPhone · iOS ${MIN_IOS} or later`].map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Icon name="check" className="h-4 w-4 text-positive" strokeWidth={2.2} />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Three phones rising from the section's bottom edge */}
      <div className="relative mx-auto mt-14 flex h-[400px] max-w-[1120px] items-start justify-center overflow-hidden px-6 sm:mt-16 sm:h-[470px] lg:h-[540px]">
        <Phone
          src="/screens/patients.webp"
          alt="Patients: upcoming surgeries and follow-ups due, each with the planned lens or visit"
          size="md"
          className="mt-20 -mr-12 hidden -rotate-[6deg] sm:block lg:-mr-8"
        />
        <Phone
          src="/screens/home.webp"
          alt="Home: today's date, a fun fact, your practice in numbers and today's surgeries"
          size="lg"
          priority
          className="relative z-10"
        />
        <Phone
          src="/screens/insights.webp"
          alt="Insights: practice overview, refractive outcomes and visual outcomes at a glance"
          size="md"
          className="mt-20 -ml-12 hidden rotate-[6deg] sm:block lg:-ml-8"
        />
      </div>
    </section>
  );
}
