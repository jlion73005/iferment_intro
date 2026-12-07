import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Background from "../../components/Background";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { posts } from "../posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | 艾酵康普茶 發酵日誌`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Background />
      <Navbar />

      <main className="flex-1">
        <article className="mx-auto max-w-2xl px-5 pt-16 pb-24 sm:px-8">
          <Link
            href="/blog"
            className="text-xs font-semibold tracking-[0.05em] text-amber-deep transition-colors hover:text-ink"
          >
            ← 返回發酵日誌
          </Link>

          <p className="mt-8 text-xs tracking-wide text-ink-faint">
            {post.date} · {post.readTime}
          </p>
          <h1 className="font-display mt-3 text-3xl font-black leading-tight text-ink sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-10 flex flex-col gap-6 border-t border-ink/12 pt-10">
            {post.content.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-16 border-t border-ink/12 pt-8">
            <Link
              href="/blog"
              className="text-xs font-semibold tracking-[0.05em] text-amber-deep transition-colors hover:text-ink"
            >
              ← 返回發酵日誌
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
