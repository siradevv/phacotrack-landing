import Icon from "./Icon";
import { Section, SectionHeading } from "./Section";
import { faqs } from "@/lib/faq";
import { CONTACT_EMAIL } from "@/lib/links";

// Native <details>: works without JavaScript, keyboard and screen-reader
// friendly, and the browser's find-in-page opens a matching answer.
export default function FAQ() {
  return (
    <Section id="faq">
      <SectionHeading eyebrow="FAQ" title="Questions, answered." />

      <div className="mx-auto mt-12 max-w-[780px] divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold text-ink sm:text-[18px]">
              {f.q}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-alt text-ink-muted transition-transform duration-200 group-open:rotate-45">
                <Icon name="plus" className="h-4 w-4" strokeWidth={2} />
              </span>
            </summary>
            <p className="-mt-1 pr-12 pb-6 text-[16px] leading-relaxed text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>

      <p className="mt-10 text-center text-[16px] text-ink-muted">
        Something else?{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-accent hover:underline hover:underline-offset-4"
        >
          Email us
        </a>
        .
      </p>
    </Section>
  );
}
