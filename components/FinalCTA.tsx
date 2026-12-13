import Image from "next/image";
import AppStoreBadge from "./AppStoreBadge";
import PlacidoRings from "./PlacidoRings";

export default function FinalCTA() {
  return (
    <section id="download" aria-labelledby="download-title" className="relative overflow-hidden bg-night text-white">
      <PlacidoRings className="absolute top-1/2 left-1/2 w-[1100px] max-w-none -translate-x-1/2 -translate-y-1/2" rings={13} />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(42,123,224,0.35),transparent)]"
      />
      <div className="relative mx-auto max-w-[1180px] px-6 py-28 text-center sm:py-36">
        <div data-reveal="scale" className="mx-auto w-fit">
          <Image
            src="/app-icon.png"
            alt=""
            width={104}
            height={104}
            className="rounded-[24px] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_20px_60px_-10px_rgba(42,123,224,0.7)]"
          />
        </div>
        <h2
          id="download-title"
          data-reveal
          style={{ ["--d" as string]: "100ms" }}
          className="mx-auto mt-10 text-[2.75rem] leading-[1] font-semibold tracking-[-0.045em] sm:text-[4.25rem] lg:text-[5rem]"
        >
          Start with your
          <br />
          <span className="text-gradient">next case.</span>
        </h2>
        <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mt-6 text-[1.125rem] text-white/65 sm:text-[1.25rem]">
          Free to download. No account needed.
        </p>
        <div data-reveal style={{ ["--d" as string]: "300ms" }} className="mt-10 flex justify-center">
          <AppStoreBadge height={56} />
        </div>
      </div>
    </section>
  );
}
