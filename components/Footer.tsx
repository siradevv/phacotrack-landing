import Image from "next/image";
import Link from "next/link";
import { APP_STORE_URL, CONTACT_EMAIL } from "@/lib/links";

const columns = [
  {
    title: "App",
    links: [
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Outcomes", href: "/#outcomes" },
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Email Support", href: `mailto:${CONTACT_EMAIL}` },
      { label: "App Store", href: APP_STORE_URL },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface-alt">
      <div className="mx-auto max-w-[1180px] px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="PhacoTrack home">
              <Image src="/app-icon-small.png" alt="" width={32} height={32} className="rounded-[8px]" />
              <span className="text-[17px] font-semibold text-ink">PhacoTrack</span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[14px] leading-relaxed text-ink-muted">
              The cataract case logbook for surgeons, on iPhone.
            </p>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-[13px] font-semibold text-ink">{c.title}</h2>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="text-[14px] text-ink-muted transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} className="text-[14px] text-ink-muted transition-colors hover:text-ink">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 text-[13px] leading-relaxed text-ink-muted md:flex-row md:justify-between">
          {/* Medical-device disclaimer — wording matches the iOS Terms of Service */}
          <p className="max-w-[640px]">
            PhacoTrack is a personal surgical logbook. It is not a registered medical
            device or clinical decision-support tool.
          </p>
          <p>&copy; {new Date().getFullYear()} PhacoTrack</p>
        </div>
      </div>
    </footer>
  );
}
