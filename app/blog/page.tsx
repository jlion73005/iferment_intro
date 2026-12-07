import type { Metadata } from "next";
import Link from "next/link";
import Background from "../components/Background";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { posts } from "./posts";

export const metadata: Metadata = {
  title: "發酵日誌 | 艾酵康普茶",
  description: "記錄艾酵康普茶在釀造路上的嘗試、失敗與發現。",
};

export default function BlogIndex() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Background />
      <Navbar />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-5 pt-16 pb-24 sm:px-8">
          <span className="kicker text-amber-deep">發酵日誌</span>
          <h1 className="font-display mt-5 max-w-2xl text-4xl font-black leading-tight text-ink sm:text-5xl">
            釀造路上的嘗試、失敗與發現
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
            這裡記錄我們在發酵缸旁觀察、等待與調整的過程——不只是成功的配方，也包含走偏的那幾次。
          </p>

          <div className="mt-16 divide-y divide-ink/12 border-t border-ink/12">
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-3 py-10 md:flex-row md:items-baseline md:gap-10"
              >
                <div className="flex items-baseline gap-4 md:w-48 md:shrink-0">
                  <span className="font-display text-sm text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs tracking-wide text-ink-faint">
                    {post.date}
                  </span>
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-amber-deep sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                    {post.excerpt}
                  </p>
                  <span className="mt-3 inline-block text-xs font-semibold tracking-[0.05em] text-amber-deep">
                    閱讀全文 →{" "}
                    <span className="font-normal tracking-wide text-ink-faint">
                      · {post.readTime}
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
