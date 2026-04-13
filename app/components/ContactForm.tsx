"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done";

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
      <div className="form-success">
        <div className="form-success-icon">✓</div>
        <p className="form-success-title">Message sent.</p>
        <p>We will be in touch within one business day.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="cf-name">Your name</label>
        <input
          id="cf-name"
          type="text"
          required
          placeholder="Jane Smith"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>
      <div className="form-row">
        <label htmlFor="cf-biz">Business name</label>
        <input
          id="cf-biz"
          type="text"
          required
          placeholder="The Kitchen, Sheffield"
          value={form.business}
          onChange={(e) => setForm({ ...form, business: e.target.value })}
        />
      </div>
      <div className="form-row">
        <label htmlFor="cf-msg">What do you want to achieve?</label>
        <textarea
          id="cf-msg"
          rows={4}
          required
          placeholder="More footfall from social, better brand awareness…"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
