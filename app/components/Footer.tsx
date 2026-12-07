import Link from "next/link";
import Mark from "./Mark";

export default function Footer() {
  return (
    <footer className="border-t border-ink/12 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-ink">
            <Mark className="h-5 w-5 text-amber-deep" />
            <span className="font-display text-base font-bold">艾酵康普茶</span>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-ink-faint">
            本產品為發酵飲品，發酵過程可能產生微量酒精（低於 0.5% ABV）與瓶內氣壓，開瓶時請緩慢旋開，避免液體噴濺。
          </p>
        </div>

        <div className="flex flex-col gap-3 text-xs text-ink-faint">
          <div className="flex flex-wrap gap-5 tracking-wide">
            <Link href="/#about" className="hover:text-ink">關於</Link>
            <Link href="/#benefits" className="hover:text-ink">功效</Link>
            <Link href="/#process" className="hover:text-ink">工藝</Link>
            <Link href="/#flavors" className="hover:text-ink">口味</Link>
            <Link href="/blog" className="hover:text-ink">日誌</Link>
            <Link href="/#faq" className="hover:text-ink">問答</Link>
          </div>
          <p>© 2026 艾酵康普茶 I-Ferment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
