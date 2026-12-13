import Icon from "./Icon";
import { Section } from "./Section";
import { faqs } from "@/lib/faq";
import { CONTACT_EMAIL } from "@/lib/links";

// Native <details>: works without JavaScript, keyboard and screen-reader
// friendly, and find-in-page opens a matching answer.
export default function FAQ() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div
            data-reveal="fade"
            className="flex items-center gap-4 border-t border-line pt-5 font-mono text-[12px] tracking-[0.14em] text-ink-muted uppercase"
          >
            <span className="text-accent">06</span>
            <span>FAQ</span>
          </div>
          <h2
            id="faq-title"
            data-reveal
            className="mt-10 text-[2.4rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-[3.25rem]"
          >
            Questions, answered.
          </h2>
          <p data-reveal className="mt-6 text-[16px] text-ink-muted">
            Something else?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent hover:underline hover:underline-offset-4">
              Email us
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left text-[17px] font-medium tracking-[-0.01em] text-ink transition-colors hover:text-accent sm:text-[18px]">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-1 ring-line transition-transform duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-surface">
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
                </span>
              </summary>
              <p className="-mt-1 pr-12 pb-7 text-[16px] leading-relaxed text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
