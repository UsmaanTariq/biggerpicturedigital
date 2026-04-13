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
  dark = false,
}: {
  value: string;
  label: string;
  dark?: boolean;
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
    <article
      ref={ref}
      className={`border rounded-2xl p-[22px] transition-[transform,box-shadow] duration-[220ms] hover:-translate-y-[3px] ${
        dark
          ? "bg-white/[0.07] border-white/[0.12] shadow-none"
          : "bg-white border-[#e4e9f5] shadow-[0_10px_28px_rgba(15,23,42,0.08)] hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)]"
      }`}
    >
      <p
        className={`mb-1.5 text-[1.7rem] leading-none font-extrabold tracking-[-0.02em] ${
          dark ? "text-white" : "text-brand-strong"
        }`}
      >
        {prefix}
        {display}
        {suffix}
      </p>
      <p className={`text-[0.86rem] leading-[1.4] ${dark ? "text-white/60" : "text-muted"}`}>
        {label}
      </p>
    </article>
  );
}
