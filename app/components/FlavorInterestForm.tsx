"use client";

import { useState, type FormEvent } from "react";

const flavorNames = [
  "經典原味",
  "蝶豆花檸檬",
  "薰衣草蜂蜜",
  "生薑薄荷",
  "荔枝玫瑰",
  "百香芒果",
];

export default function FlavorInterestForm() {
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function toggleFlavor(name: string) {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="font-display max-w-md text-base leading-relaxed text-ink">
        謝謝你的回饋！
        {selected.length > 0 && (
          <>
            我們會把{" "}
            <span className="font-semibold text-amber-deep">
              {selected.join("、")}
            </span>{" "}
            列入優先量產評估，
          </>
        )}
        正式上市時會第一時間通知 {email}。
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {flavorNames.map((name) => {
          const active = selected.includes(name);
          return (
            <button
              key={name}
              type="button"
              onClick={() => toggleFlavor(name)}
              aria-pressed={active}
              className={`border px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                active
                  ? "border-ink bg-ink text-parchment"
                  : "border-ink/25 text-ink-soft hover:border-ink/60 hover:text-ink"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <div className="flex w-full max-w-md items-end gap-4 border-b border-ink/25">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="你的 Email"
          className="w-full bg-transparent py-2 text-sm text-ink placeholder:text-ink-faint outline-none"
        />
        <button
          type="submit"
          className="shrink-0 pb-2 text-sm font-semibold tracking-[0.04em] text-amber-deep transition-colors hover:text-ink"
        >
          送出 →
        </button>
      </div>
    </form>
  );
}
