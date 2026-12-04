import { Fragment } from "react";
import Link from "next/link";
import {
  Magnetic,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion";
import { getDictionary, localizeHref, type Locale } from "@/lib/i18n";
import type { ServiceLandingContent } from "@/content/pages/types";

type SeoServicePageProps = {
  content: ServiceLandingContent;
  locale?: Locale;
};

/**
 * Presentational layout for a "SEO service landing" page.
 * All copy comes from {@link ServiceLandingContent}; see `content/pages/`.
 */
export function SeoServicePage({ content, locale = "fr" }: SeoServicePageProps) {
  const {
    eyebrow,
    titleLines,
    intro,
    proofPoints,
    sections,
    outcomes,
    serviceAreas,
    relatedLinks,
    faq,
    headings,
  } = content;
  const common = getDictionary(locale).common;
  const copy = {
    fr: {
      sectionsEyebrow: "Concrètement",
      sectionsTitle: "Ce que nous construisons pour vous.",
      sectionsText:
        "Chaque point est cadré avec vous, à partir de votre activité et de vos priorités, puis chiffré noir sur blanc dans le devis.",
      localEyebrow: "Proximité",
      localTitle: "Un interlocuteur dans le Nord Franche-Comté.",
      localText:
        "Rendez-vous sur place dans le Pays de Montbéliard et le Territoire de Belfort, puis suivi à distance. Vous trouverez aussi ci-dessous nos autres services.",
      area: "Secteur d’intervention",
      expected: "Ce que ça change",
      outcomesTitle: "Un site utile avant d’être simplement beau.",
      seePricing: "Voir les tarifs",
    },
    en: {
      sectionsEyebrow: "In practice",
      sectionsTitle: "What we build for you.",
      sectionsText:
        "Every item is scoped with you, based on your business and your priorities, then priced in black and white in the quote.",
      localEyebrow: "Close to you",
      localTitle: "A contact in northern Franche-Comté.",
      localText:
        "On-site meetings around Montbéliard and Belfort, then remote follow-up. Our other services are listed below.",
      area: "Service area",
      expected: "What changes",
      outcomesTitle: "A useful website before a simply beautiful one.",
      seePricing: "See pricing",
    },
  }[locale];

  return (
    <main>
      <header className="bg-fog px-6 pb-20 pt-32 text-center md:pb-24 md:pt-40">
        <div>
          <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
            {eyebrow}
          </span>
          <h1 className="mx-auto max-w-5xl text-[clamp(36px,8vw,88px)] font-bold leading-[1.04] tracking-[-0.022em]">
            {titleLines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && (<>{" "}<br /></>)}
                {line}
              </Fragment>
            ))}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-graphite md:text-xl">
            {intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Magnetic>
              <Link
                href={localizeHref("/contact", locale)}
                className="inline-flex rounded-full bg-azure px-6 py-3 text-xl text-white transition-colors hover:bg-[#0077ed]"
              >
                {common.requestQuote}
              </Link>
            </Magnetic>
            <Link
              href={localizeHref("/tarifs", locale)}
              className="text-lg text-cobalt hover:underline"
            >
              {copy.seePricing} ›
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-snow px-6 py-20">
        <StaggerGroup className="mx-auto grid max-w-[1200px] grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-silver bg-silver md:grid-cols-3">
          {proofPoints.map((point) => (
            <StaggerItem key={point} className="bg-snow p-8">
              <span className="mb-4 block h-1 w-10 rounded-full bg-azure" />
              <p className="text-[17px] leading-relaxed text-slate">{point}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="bg-fog px-6 py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
              {copy.sectionsEyebrow}
            </span>
            <h2 className="text-[clamp(32px,4.5vw,48px)] font-bold leading-[1.1] tracking-[-0.016em]">
              {headings?.sectionsTitle ?? copy.sectionsTitle}
            </h2>
            <p className="mt-5 text-xl font-light leading-relaxed text-graphite">
              {copy.sectionsText}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4">
            {sections.map((section, index) => (
              <Reveal key={section.title} dir="zoom" delay={index * 0.08}>
                <article className="rounded-[28px] bg-snow p-8">
                  <h3 className="mb-3 text-2xl font-semibold tracking-tight">
                    {section.title}
                  </h3>
                  <p className="text-[17px] leading-relaxed text-graphite">
                    {section.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {(serviceAreas?.length || relatedLinks?.length) && (
        <section className="bg-snow px-6 py-28">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
                {copy.localEyebrow}
              </span>
              <h2 className="text-[clamp(32px,4.5vw,48px)] font-bold leading-[1.1] tracking-[-0.016em]">
                {copy.localTitle}
              </h2>
              <p className="mt-5 text-xl font-light leading-relaxed text-graphite">
                {copy.localText}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4">
              {serviceAreas?.length ? (
                <Reveal dir="zoom">
                  <article className="rounded-[28px] bg-fog p-8">
                    <h3 className="mb-5 text-2xl font-semibold tracking-tight">
                      {copy.area}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {serviceAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-full border border-silver bg-snow px-4 py-2 text-sm text-slate"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ) : null}

              {relatedLinks?.length ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {relatedLinks.map((link, index) => (
                    <Reveal key={link.href} dir="zoom" delay={index * 0.06}>
                      <Link
                        href={localizeHref(link.href, locale)}
                        className="block h-full rounded-[28px] bg-fog p-7 transition-colors hover:bg-silver/60"
                      >
                        <h3 className="text-xl font-semibold tracking-tight">
                          {link.label}
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                          {link.description}
                        </p>
                        <span className="mt-5 inline-block text-[17px] text-cobalt">
                          {common.readPage} ›
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      )}

      <section className="bg-snow px-6 py-28">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="mb-12 max-w-3xl">
            <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
              {copy.expected}
            </span>
            <h2 className="text-[clamp(32px,4.5vw,48px)] font-bold leading-[1.1] tracking-[-0.016em]">
              {headings?.outcomesTitle ?? copy.outcomesTitle}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {outcomes.map((outcome) => (
              <Reveal key={outcome} dir="zoom">
                <div className="flex h-full items-start gap-4 rounded-[28px] bg-fog p-7">
                  <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-azure" />
                  <p className="text-[17px] leading-relaxed text-slate">
                    {outcome}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-fog px-6 py-28">
        <div className="mx-auto max-w-[900px]">
          <Reveal className="mb-12 text-center">
            <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
              {common.faq}
            </span>
            <h2 className="text-[clamp(32px,4.5vw,48px)] font-bold leading-[1.1] tracking-[-0.016em]">
              {common.frequentQuestions}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-3">
            {faq.map((item) => (
              <Reveal key={item.question}>
                <article className="rounded-[28px] bg-snow p-7">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-graphite">
                    {item.answer}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-snow px-6 py-32 text-center">
        <Reveal>
          <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
            {common.projectCtaEyebrow}
          </span>
          <h2 className="text-[clamp(48px,9vw,88px)] font-bold leading-[1.04] tracking-[-0.022em]">
            {headings?.ctaTitle ?? common.projectCtaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-xl font-light text-graphite">
            {common.projectCtaText}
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
