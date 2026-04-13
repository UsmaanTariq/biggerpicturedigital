"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done";

const fieldClass =
  "w-full border border-[#e4e9f5] rounded-[10px] px-3.5 py-[11px] text-[0.9rem] font-[inherit] text-ink bg-[#f7f9ff] outline-none transition-[border-color,box-shadow] duration-[180ms] resize-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(67,56,202,0.12)]";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", business: "", message: "" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center justify-center gap-2.5 min-h-[200px] text-center">
        <div className="w-[46px] h-[46px] rounded-full bg-brand/10 text-brand text-[1.2rem] font-extrabold flex items-center justify-center">
          ✓
        </div>
        <p className="text-[1.1rem] font-bold text-brand-strong">Message sent.</p>
        <p className="text-muted text-[0.9rem]">We will be in touch within one business day.</p>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-name" className="text-[0.8rem] font-bold text-ink tracking-[0.01em]">
          Your name
        </label>
        <input
          id="cf-name"
          type="text"
          required
          placeholder="Jane Smith"
          value={form.name}
          className={fieldClass}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-biz" className="text-[0.8rem] font-bold text-ink tracking-[0.01em]">
          Business name
        </label>
        <input
          id="cf-biz"
          type="text"
          required
          placeholder="The Kitchen, Sheffield"
          value={form.business}
          className={fieldClass}
          onChange={(e) => setForm({ ...form, business: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="cf-msg" className="text-[0.8rem] font-bold text-ink tracking-[0.01em]">
          What do you want to achieve?
        </label>
        <textarea
          id="cf-msg"
          rows={4}
          required
          placeholder="More footfall from social, better brand awareness…"
          value={form.message}
          className={fieldClass}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
