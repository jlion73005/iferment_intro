"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="font-display text-lg text-parchment">
        謝謝訂閱，上市當天我們會通知 {email}。
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md items-end gap-4 border-b border-parchment/35 pb-2"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="你的 Email"
        className="w-full bg-transparent py-1 text-sm text-parchment placeholder:text-parchment/40 outline-none"
      />
      <button
        type="submit"
        className="shrink-0 text-sm font-semibold tracking-[0.04em] text-amber transition-colors hover:text-parchment"
      >
        訂閱 →
      </button>
    </form>
  );
}
