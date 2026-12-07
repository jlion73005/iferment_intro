"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Mark from "./Mark";

const STORAGE_KEY = "aijiao-visitor-name";
const UPDATE_EVENT = "aijiao-name-updated";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(UPDATE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(UPDATE_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function noopSubscribe() {
  return () => {};
}

function getServerSnapshot(): string | null {
  return null;
}

function setStoredName(value: string) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // ignore storage failures (private browsing, etc.)
  }
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export default function WelcomeGreeting() {
  const storedName = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  // false during SSR/hydration, true once on the client — avoids flashing the modal
  // before localStorage has been read.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const [input, setInput] = useState("");
  const [editing, setEditing] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (!hydrated) return null;

  const showModal = storedName === null || editing;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setStoredName(trimmed);
    setEditing(false);
    setDismissed(false);
    setInput("");
  }

  function handleChangeName() {
    setInput(storedName ?? "");
    setEditing(true);
  }

  return (
    <>
      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/50 px-5 backdrop-blur-sm">
          <div className="glass w-full max-w-sm rounded-2xl p-8 text-center">
            <Mark className="mx-auto h-9 w-9 text-amber-deep" />
            <p className="font-display mt-4 text-xl font-bold text-ink">
              歡迎來到艾酵康普茶
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              在開始逛之前，想請問怎麼稱呼你？
            </p>
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <input
                autoFocus
                required
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="輸入你的稱呼"
                className="font-display border-b border-ink/25 bg-transparent px-1 py-2 text-center text-base text-ink outline-none placeholder:font-sans placeholder:text-sm placeholder:text-ink-faint focus:border-amber"
              />
              <button
                type="submit"
                className="bg-ink px-5 py-2.5 text-sm font-semibold tracking-[0.04em] text-parchment transition-opacity hover:opacity-85"
              >
                開始探索 →
              </button>
            </form>
          </div>
        </div>
      )}

      {storedName && !showModal && !dismissed && (
        <div className="relative flex items-center justify-center gap-4 bg-ink px-10 py-2.5 text-center text-xs text-parchment sm:text-sm">
          <span>
            嗨，<span className="font-semibold">{storedName}</span>
            ，歡迎光臨艾酵康普茶。
          </span>
          <button
            type="button"
            onClick={handleChangeName}
            className="shrink-0 text-amber underline-offset-2 hover:underline"
          >
            更改稱呼
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="關閉"
            className="absolute right-3 text-parchment/60 hover:text-parchment"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
