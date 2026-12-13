"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { APP_STORE_URL } from "@/lib/links";

const links = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu and gives focus back to the button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ${
        solid
          ? "border-b border-line/80 bg-surface/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6"
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="PhacoTrack home">
          <Image
            src="/app-icon-small.png"
            alt=""
            width={32}
            height={32}
            className="rounded-[8px]"
          />
          <span className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
            PhacoTrack
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={APP_STORE_URL}
            className="rounded-full bg-accent px-4 py-1.5 text-[14px] font-semibold text-white transition-colors hover:bg-accent-strong"
          >
            Download
          </a>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="relative block h-3 w-[18px]" aria-hidden="true">
            <span
              className={`absolute left-0 h-[1.5px] w-full rounded bg-ink transition-transform duration-200 ${
                open ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full rounded bg-ink transition-transform duration-200 ${
                open ? "top-[5px] -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line/80 md:hidden">
          <ul className="mx-auto max-w-[1120px] px-6 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block py-3 text-[17px] text-ink"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 pb-3">
              <a
                href={APP_STORE_URL}
                className="block rounded-xl bg-accent py-3 text-center text-[17px] font-semibold text-white"
              >
                Download on the App Store
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
