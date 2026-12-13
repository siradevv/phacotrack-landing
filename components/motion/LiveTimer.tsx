"use client";

import { useEffect, useState } from "react";

// A running operation timer, like the app's Live Activity. Starts from a
// few minutes in so it reads as an operation under way.
export default function LiveTimer({ startSeconds = 446 }: { startSeconds?: number }) {
  const [seconds, setSeconds] = useState(startSeconds);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <span className="tabular-nums" aria-label={`Operation time ${m} minutes ${s} seconds`}>
      {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
    </span>
  );
}
