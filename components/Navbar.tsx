"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { APP_STORE_URL } from "@/lib/links";

const links = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Outcomes", href: "/#outcomes" },
  { label: "Features", href: "/#features" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Pricing", href: "/#pricing" },
];

/**
 * `overDarkHero`: the home page starts with a dark hero (#hero), so the bar
 * is light-on-dark until the hero has scrolled away.
 */
export default function Navbar({ overDarkHero = false }: { overDarkHero?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onHero, setOnHero] = useState(overDarkHero);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const hero = overDarkHero ? document.getElementById("hero") : null;
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (hero) setOnHero(window.scrollY < hero.offsetHeight - 64);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [overDarkHero]);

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

  const dark = onHero;
  const solid = scrolled || open;
  const bar = dark
    ? solid
      ? "border-white/10 bg-night/70 backdrop-blur-xl backdrop-saturate-150"
      : "border-transparent"
    : solid
      ? "border-line/80 bg-surface/75 backdrop-blur-xl backdrop-saturate-150"
      : "border-transparent";
  const text = dark ? "text-white" : "text-ink";
  const muted = dark ? "text-white/65 hover:text-white" : "text-ink-muted hover:text-ink";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-300 ${bar}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="PhacoTrack home">
          <Image src="/app-icon-small.png" alt="" width={30} height={30} className="rounded-[7px]" />
          <span className={`text-[16px] font-semibold tracking-[-0.01em] ${text}`}>PhacoTrack</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`text-[13.5px] transition-colors ${muted}`}>
              {l.label}
            </a>
          ))}
          <a
            href={APP_STORE_URL}
            className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-colors ${
              dark ? "bg-white text-night hover:bg-white/85" : "bg-ink text-surface hover:bg-ink/85"
            }`}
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
              className={`absolute left-0 h-[1.5px] w-full rounded transition-transform duration-200 ${
                dark ? "bg-white" : "bg-ink"
              } ${open ? "top-[5px] rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full rounded transition-transform duration-200 ${
                dark ? "bg-white" : "bg-ink"
              } ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className={`border-t md:hidden ${dark ? "border-white/10" : "border-line/80"}`}>
          <ul className="mx-auto max-w-[1180px] px-6 py-3">
            {[...links, { label: "FAQ", href: "/#faq" }].map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`block py-3 text-[17px] ${text}`} onClick={() => setOpen(false)}>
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
