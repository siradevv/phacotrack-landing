import Image from "next/image";
import AppStoreBadge from "./AppStoreBadge";

export default function FinalCTA() {
  return (
    <section id="download" aria-labelledby="download-title" className="px-6 pb-20 sm:pb-24 lg:pb-32">
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#2a7be0_0%,#1650b0_100%)] px-6 py-16 text-center text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.22),transparent)]"
        />
        <div className="relative">
          <Image
            src="/app-icon.png"
            alt=""
            width={88}
            height={88}
            className="mx-auto rounded-[20px] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.35)]"
          />
          <h2
            id="download-title"
            className="mt-7 text-[2rem] leading-[1.1] font-bold tracking-[-0.025em] text-balance sm:text-[2.75rem]"
          >
            Know your numbers.
            <br />
            Start with your next case.
          </h2>
          <p className="mt-4 text-[1.0625rem] text-white/80 sm:text-[1.1875rem]">
            Free to download. No account needed.
          </p>
          <div className="mt-8 flex justify-center">
            <AppStoreBadge height={54} />
          </div>
        </div>
      </div>
    </section>
  );
}
