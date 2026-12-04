import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Magnetic, Reveal } from "@/components/motion";
import { JsonLd } from "@/components/ui/json-ld";
import { buildPostMetadata, blogPostingJsonLd } from "@/lib/seo";
import {
  blogPosts,
  getPostBySlug,
  getRelatedReading,
  formatPostDate,
  type ContentBlock,
} from "@/lib/blog";
import {
  getDictionary,
  localizeHref,
  type Locale,
} from "@/lib/i18n";

type Params = { slug: string };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildPostMetadata(post, "fr");
}

const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Renders `[label](/internal-path)` markers inside body text as localized links. */
function RichText({ text, locale }: { text: string; locale: Locale }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const [raw, label, href] = match;
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <Link
        key={start}
        href={localizeHref(href, locale)}
        className="font-medium text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
      >
        {label}
      </Link>,
    );
    last = start + raw.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Block({
  block,
  locale,
  lead = false,
}: {
  block: ContentBlock;
  locale: Locale;
  lead?: boolean;
}) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-14 scroll-mt-28 text-[clamp(25px,3.6vw,32px)] font-bold leading-[1.2] tracking-[-0.015em] text-ink text-balance">
          <span className="mr-3 inline-block h-[0.7em] w-1 translate-y-px rounded-full bg-azure align-middle" />
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-9 text-[clamp(20px,2.6vw,23px)] font-semibold leading-[1.3] tracking-[-0.01em] text-ink text-balance">
          {block.text}
        </h3>
      );
    case "p":
      if (lead) {
        return (
          <p className="text-[clamp(19px,2.4vw,22px)] font-light leading-[1.6] text-ink text-pretty">
            <RichText text={block.text} locale={locale} />
          </p>
        );
      }
      return (
        <p className="mt-6 text-[18px] leading-[1.8] text-slate text-pretty">
          <RichText text={block.text} locale={locale} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-6 space-y-3.5">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[18px] leading-[1.7] text-slate text-pretty"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="mt-1 h-5 w-5 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M5 12.5 L10 17.5 L19 7"
                  stroke="#0071e3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>
                <RichText text={item} locale={locale} />
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

const postCopy = {
  fr: {
    back: "‹ Tous les articles",
    ctaTitle: "Un projet de site web ?",
    relatedTitle: "Sur le même sujet",
    by: "Par",
    role: ", fondateur de WebCode Studio",
  },
  en: {
    back: "‹ All articles",
    ctaTitle: "Planning a website project?",
    relatedTitle: "Related reading",
    by: "By",
    role: ", founder of WebCode Studio",
  },
} as const satisfies Record<Locale, object>;

export function BlogPostPageContent({
  slug,
  locale = "fr",
}: {
  slug: string;
  locale?: Locale;
}) {
  const post = getPostBySlug(slug, locale);
  if (!post) notFound();
  const t = postCopy[locale];
  const common = getDictionary(locale).common;
  const relatedReading = getRelatedReading(slug, locale);

  return (
    <main>
      <JsonLd data={blogPostingJsonLd(post, locale)} />

      {/* ARTICLE HEADER */}
      <header className="bg-fog px-6 pb-16 pt-40">
        <div className="mx-auto max-w-3xl">
          <Link
            href={localizeHref("/blog", locale)}
            className="text-[15px] text-cobalt hover:underline"
          >
            {t.back}
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            <span className="text-azure">{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-silver" />
            <time dateTime={post.datePublished} className="text-graphite">
              {formatPostDate(post.datePublished, locale)}
            </time>
            <span className="h-1 w-1 rounded-full bg-silver" />
            <span className="text-graphite">
              {post.readingMinutes} {common.minutesRead}
            </span>
          </div>
          <p className="mt-3 text-[15px] text-graphite">
            {t.by}{" "}
            <Link
              href={localizeHref("/a-propos", locale)}
              rel="author"
              className="font-medium text-cobalt hover:underline"
            >
              Quentin Bonzom
            </Link>
            {t.role}
          </p>
          <h1 className="mt-4 text-[clamp(34px,6vw,60px)] font-bold leading-[1.06] tracking-[-0.02em] text-balance">
            {post.title}
          </h1>
        </div>
      </header>

      {/* ARTICLE BODY */}
      <article className="bg-snow px-6 py-16">
        <div className="mx-auto max-w-170">
          {post.content.map((block, i) => (
            <Block
              key={i}
              block={block}
              locale={locale}
              lead={i === 0 && block.type === "p"}
            />
          ))}

          {relatedReading.length > 0 && (
            <nav
              aria-label={t.relatedTitle}
              className="mt-16 border-t border-silver pt-8"
            >
              <h2 className="text-[clamp(20px,3vw,24px)] font-bold tracking-[-0.01em]">
                {t.relatedTitle}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {relatedReading.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizeHref(link.href, locale)}
                      className="text-[17px] text-cobalt hover:underline"
                    >
                      {link.label} ›
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </article>

      {/* CTA */}
      <section className="bg-fog px-6 py-28 text-center">
        <Reveal>
          <h2 className="text-[clamp(32px,5vw,48px)] font-bold leading-[1.1] tracking-[-0.016em]">
            {t.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xl font-light text-graphite">
            {common.freeConsultation} • {common.customQuote} • {common.response24}
          </p>
          <Magnetic className="mt-8">
            <Link
              href={localizeHref("/contact", locale)}
              className="inline-flex rounded-full bg-azure px-6 py-3 text-xl text-white transition-colors hover:bg-[#0077ed]"
            >
              {common.startProject}
            </Link>
          </Magnetic>
        </Reveal>
      </section>
    </main>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  return <BlogPostPageContent slug={slug} locale="fr" />;
}
