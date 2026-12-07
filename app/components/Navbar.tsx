"use client";

import { useState } from "react";
import Link from "next/link";
import Mark from "./Mark";

const links = [
  { href: "/#about", label: "關於" },
  { href: "/#benefits", label: "功效" },
  { href: "/#process", label: "工藝" },
  { href: "/#flavors", label: "口味" },
  { href: "/blog", label: "日誌" },
  { href: "/#reviews", label: "迴響" },
  { href: "/#faq", label: "問答" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-5 pt-5 sm:px-8">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-xl px-5 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 text-ink">
          <Mark className="h-6 w-6 text-amber" />
          <span className="font-display text-[1.05rem] font-bold tracking-wide">
            艾酵康普茶
          </span>
        </Link>

        <ul className="hidden items-center gap-8 text-[0.8rem] font-medium tracking-[0.08em] text-ink-soft lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="border-b border-transparent pb-1 transition-colors hover:border-amber hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#newsletter"
          className="hidden border border-ink/70 px-4 py-2 text-[0.78rem] font-semibold tracking-[0.06em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-parchment lg:inline-block"
        >
          上市通知
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center border border-ink/30 text-ink lg:hidden"
          aria-label="開啟選單"
          aria-expanded={open}
        >
          <span className="text-base">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 grid max-w-6xl gap-1 rounded-xl p-2 sm:grid-cols-2 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-ink-soft hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#newsletter"
            onClick={() => setOpen(false)}
            className="mt-1 border border-ink/70 px-4 py-2.5 text-center text-sm font-semibold text-ink sm:col-span-2"
          >
            上市通知
          </Link>
        </div>
      )}
    </header>
  );
}
