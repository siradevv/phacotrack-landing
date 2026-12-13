// FAQ text — used by the FAQ section and by the FAQPage structured data in
// app/layout.tsx, so both always say the same thing. Every answer must match
// what the app and server actually do (checked against app 1.3).

import { MIN_IOS } from "./links";

export type FaqItem = { q: string; a: string };

export const faqs: FaqItem[] = [
  {
    q: "Do I need an account?",
    a: "No. Download the app and start logging — without an account your cases stay on your iPhone and never reach our server. A free Sign in with Apple gives you more AI scans each day, and Pro cloud sync needs one.",
  },
  {
    q: "Which printouts can PhacoTrack read?",
    a: "Optical and immersion biometry printouts (including the IOL power tables), specular microscopy cell counts, autokeratometry, phaco machine summaries and printed operating lists. Every value is shown for you to check and edit, and nothing is saved until you tap Save.",
  },
  {
    q: "Can I try it without entering my own patients?",
    a: "Yes. Open the Sample Practice from Home or Settings: the app fills with 122 made-up patients so you can explore every screen or show a colleague. Your own patients are kept out of sight and come back when you tap Exit.",
  },
  {
    q: "Is my patient data safe?",
    a: "Your cases live on your iPhone, and you can lock the app with Face ID or Touch ID. With Pro cloud sync, the patient's name, hospital number and date of birth are encrypted on your iPhone (AES-256-GCM) before upload, with a key tied to your Apple account. An AI scan sends only the photo, with no patient details attached, and we don't keep it. No ads, and no selling of data.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Logging cases, browsing patients and Insights all work without a connection. Only AI scanning and Pro cloud sync need one; sync catches up when you're back online.",
  },
  {
    q: "Can I export my data?",
    a: "Yes. Everyone can export a spreadsheet (CSV) that opens cleanly in Excel, Numbers, SPSS or R. Pro adds PDF case reports, with an option to anonymise them, and a password-locked backup file you can restore later.",
  },
  {
    q: "What happens if I stop Pro?",
    a: "Nothing is deleted. You keep every case and can still open and edit them. Cloud sync, PDF reports and the detailed Insights screens stop, and adding new cases follows the free plan again.",
  },
  {
    q: "Is PhacoTrack a medical device?",
    a: "No. It is a personal logbook for surgeons to review their own cases. It doesn't diagnose or recommend treatment, and every clinical decision stays with the surgeon.",
  },
  {
    q: "How is it different from an IOL calculator?",
    a: "An IOL calculator helps you choose a lens for one eye. PhacoTrack follows what happened afterwards, across all your eyes — how close you landed to target, by lens and formula, your SIA, and your complication rate over time.",
  },
  {
    q: "Which devices does it run on?",
    a: `iPhone, with iOS ${MIN_IOS} or later.`,
  },
];
