"use client";

import { useEffect, useRef, useState } from "react";

function parse(val: string): { num: number; prefix: string; suffix: string } {
  const m = val.match(/^([^0-9]*)([0-9.]+)(.*)$/);
  if (!m) return { num: 0, prefix: "", suffix: val };
  return { num: parseFloat(m[2]), prefix: m[1], suffix: m[3] };
}

export default function StatCounter({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const { num, prefix, suffix } = parse(value);
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ran.current) {
          ran.current = true;
          const duration = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(ease * num));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [num]);

  return (
    <article ref={ref} className="stat-card">
      <p className="stat-value">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="stat-label">{label}</p>
    </article>
  );
}
