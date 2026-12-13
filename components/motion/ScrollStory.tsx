"use client";

import { useEffect, useRef, useState } from "react";

export type StoryStep = {
  key: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  visual: React.ReactNode;
};

// Apple-style scrolling story: the steps scroll on the left while one
// sticky panel on the right swaps to the active step's visual. Below `lg`
// each step simply shows its own visual underneath (no sticky panel).
export default function ScrollStory({ steps }: { steps: StoryStep[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const listRef = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    // A step is active while it crosses the middle band of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));

    // Progress line beside the steps.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = listRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const mid = window.innerHeight / 2;
        const p = (mid - rect.top) / rect.height;
        setProgress(Math.max(0, Math.min(1, p)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
      <ol ref={listRef} className="relative lg:pl-10">
        {/* progress rail (desktop) */}
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-0 hidden w-px bg-line lg:block">
          <div
            className="w-px bg-accent transition-[height] duration-150"
            style={{ height: `${progress * 100}%` }}
          />
        </div>

        {steps.map((s, i) => (
          <li
            key={s.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="relative py-10 first:pt-0 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:py-0"
          >
            {/* rail dot */}
            <span
              aria-hidden="true"
              className={`absolute top-1/2 -left-10 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-surface transition-colors duration-500 lg:block ${
                i <= active ? "bg-accent" : "bg-line"
              }`}
            />
            <div
              className={`transition-opacity duration-500 ${
                i === active ? "lg:opacity-100" : "lg:opacity-35"
              }`}
            >
              <p className="font-mono text-[12px] tracking-[0.14em] text-accent uppercase">{s.label}</p>
              <h3 className="mt-4 text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] text-ink sm:text-[2.6rem]">
                {s.title}
              </h3>
              <p className="mt-5 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink-muted sm:text-[1.1875rem]">
                {s.body}
              </p>
              <ul className="mt-7 max-w-[34rem] divide-y divide-line border-y border-line">
                {s.points.map((p) => (
                  <li key={p} className="py-3.5 text-[15.5px] leading-snug text-ink">
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* inline visual below lg */}
            <div className="mt-12 lg:hidden" data-reveal="scale">
              {s.visual}
            </div>
          </li>
        ))}
      </ol>

      {/* sticky panel (desktop) */}
      <div className="hidden lg:block">
        <div className="sticky top-[12vh] h-[76vh]">
          <div className="relative h-full overflow-hidden rounded-[36px] bg-surface-alt">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,color-mix(in_srgb,var(--color-accent)_14%,transparent),transparent)]"
            />
            {steps.map((s, i) => (
              <div
                key={s.key}
                aria-hidden={i !== active}
                className={`absolute inset-0 flex items-center justify-center p-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  i === active
                    ? "translate-y-0 scale-100 opacity-100"
                    : i < active
                      ? "pointer-events-none -translate-y-10 scale-[0.97] opacity-0"
                      : "pointer-events-none translate-y-10 scale-[0.97] opacity-0"
                }`}
              >
                {s.visual}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
