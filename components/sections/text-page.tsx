import Link from "next/link";
import { localizeHref, type Locale } from "@/lib/i18n";
import type { TextPageBlock, TextPageContent } from "@/content/pages/legal";

/** Simple long-form layout for the about, legal notice and privacy pages. */
export function TextPage({
  content,
  locale = "fr",
}: {
  content: TextPageContent;
  locale?: Locale;
}) {
  return (
    <main>
      <header className="bg-fog px-6 pb-16 pt-32 md:pt-40">
        <div className="mx-auto max-w-3xl">
          <span className="mb-3 block text-xl font-semibold tracking-tight text-cobalt">
            {content.eyebrow}
          </span>
          <h1 className="text-[clamp(34px,6vw,56px)] font-bold leading-[1.08] tracking-[-0.02em] text-balance">
            {content.title}
          </h1>
          {content.intro && (
            <p className="mt-6 text-[clamp(18px,2.2vw,21px)] font-light leading-relaxed text-ink text-pretty">
              {content.intro}
            </p>
          )}
          {content.updated && (
            <p className="mt-4 text-sm text-graphite">{content.updated}</p>
          )}
        </div>
      </header>

      <article className="bg-snow px-6 py-16">
        <div className="mx-auto max-w-3xl">
          {content.sections.map((section) => (
            <section key={section.heading} className="mt-12 first:mt-0">
              <h2 className="text-[clamp(22px,3vw,28px)] font-bold tracking-[-0.01em]">
                {section.heading}
              </h2>
              {section.blocks.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </section>
          ))}

          {content.cta && (
            <Link
              href={localizeHref(content.cta.href, locale)}
              className="mt-14 inline-flex rounded-full bg-azure px-6 py-3 text-lg text-white transition-colors hover:bg-[#0077ed]"
            >
              {content.cta.label}
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}

function Block({ block }: { block: TextPageBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-4 text-[17px] leading-[1.8] text-slate text-pretty">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-[1.7] text-slate">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "dl":
      return (
        <dl className="mt-4 divide-y divide-silver rounded-2xl border border-silver">
          {block.items.map((item) => (
            <div
              key={item.term}
              className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
            >
              <dt className="text-[15px] font-semibold text-ink">{item.term}</dt>
              <dd className="text-[15px] text-slate">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
  }
}
