"use client";

import { useEffect, useRef, useState } from "react";

// Shows a patient detail turning into ciphertext, over and over: plain →
// scrambling → encrypted (held) → back. Illustrates on-device encryption;
// the "ciphertext" is decorative, not real output.

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789+/=";

function scramble(length: number) {
  let out = "";
  for (let i = 0; i < length; i++) out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  return out;
}

export default function CipherText({
  plain,
  cipher,
  offset = 0,
}: {
  plain: string;
  cipher: string;
  /** ms delay so several lines don't flip in lockstep */
  offset?: number;
}) {
  const [text, setText] = useState(cipher);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    let running = false;

    const cycle = () => {
      setText(plain);
      // plain for 1.6 s, then ~0.9 s of scrambling, then hold the cipher
      timers.push(
        window.setTimeout(() => {
          let step = 0;
          const steps = 14;
          const id = window.setInterval(() => {
            step++;
            const revealed = Math.floor((step / steps) * cipher.length);
            setText(cipher.slice(0, revealed) + scramble(Math.max(0, cipher.length - revealed)));
            if (step >= steps) {
              window.clearInterval(id);
              setText(cipher);
            }
          }, 65);
          timers.push(id);
        }, 1600),
      );
      timers.push(window.setTimeout(cycle, 6200));
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        timers.push(window.setTimeout(cycle, offset));
      } else if (!entry.isIntersecting && running) {
        running = false;
        timers.forEach((t) => {
          window.clearTimeout(t);
          window.clearInterval(t);
        });
        timers = [];
        setText(cipher);
      }
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      timers.forEach((t) => {
        window.clearTimeout(t);
        window.clearInterval(t);
      });
    };
  }, [plain, cipher, offset]);

  return (
    <span ref={ref} className="font-mono" aria-hidden="true">
      {text}
    </span>
  );
}
