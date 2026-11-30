import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, Magnetic } from "@/components/motion";
import { TiltCard } from "@/components/ui/tilt-card";
import { Counter } from "@/components/ui/counter";
import { JsonLd } from "@/components/ui/json-ld";
import {
  HeroParallax,
  type ParallaxProject,
} from "@/components/sections/hero-parallax";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  getSeoPage,
} from "@/lib/seo";
import {
  getDictionary,
  localizeHref,
  type Locale,
} from "@/lib/i18n";
import { homeContent } from "@/content/pages/home";
import { projetsContent } from "@/content/pages/projets";

export const metadata: Metadata = buildPageMetadata(getSeoPage("home"), "fr");

const services = [
  {
    title: "Développement Web",
    desc: "Sites sur mesure, rapides et responsive, conçus pour convertir vos visiteurs en clients.",
    href: "/creation-site-internet-montbeliard",
    linkLabel: "Création site web Montbéliard",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-10 w-10" aria-hidden>
        <path d="M11 9 L5 16 L11 23 M21 9 L27 16 L21 23 M18 6 L14 26" stroke="#1d1d1f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Logiciel de gestion sur mesure",
    desc: "Clients, devis-factures, planning, suivi de dossiers : un logiciel de gestion calé sur les process de votre entreprise.",
    href: "/applications-metier-montbeliard",
    linkLabel: "Logiciel de gestion sur mesure",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-10 w-10" aria-hidden>
        <rect x="4" y="5" width="24" height="22" rx="3" stroke="#1d1d1f" strokeWidth="1.6" />
        <path d="M4 11 H28 M10 5 V27" stroke="#1d1d1f" strokeWidth="1.6" />
        <path d="M14 16 H24 M14 21 H24" stroke="#1d1d1f" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Design UI/UX",
    desc: "Interfaces intuitives et expériences mémorables, du prototype au design system.",
    href: "/services#showcases",
    linkLabel: "Voir le design UI/UX",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-10 w-10" aria-hidden>
        <circle cx="16" cy="16" r="13" stroke="#1d1d1f" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="4" stroke="#1d1d1f" strokeWidth="1.6" />
        <path d="M16 3 V12 M16 20 V29 M3 16 H12 M20 16 H29" stroke="#1d1d1f" strokeWidth="1.6" />
      </svg>
    ),
  },
];

/** Towns in the service-area list that have their own local landing page. */
const townPages: Record<string, string> = {
  Montbéliard: "/creation-site-internet-montbeliard",
  Belfort: "/creation-site-internet-belfort",
};

const counters = [
  { target: 2, suffix: "+", l: { fr: "Pays", en: "Countries" } },
];

/** Fill the 3 parallax rows (15 cards) by repeating the real projects. */
function buildParallaxProjects(locale: Locale): ParallaxProject[] {
  const source = projetsContent[locale].projects;
  return Array.from({ length: 15 }, (_, i) => {
    const p = source[i % source.length];
    return {
      title: p.title,
      tagline: p.cat,
      href: p.href,
      external: true,
      thumbnail: p.img,
    };
  });
}

export function HomePage({ locale = "fr" }: { locale?: Locale }) {
  const t = homeContent[locale];
  const common = getDictionary(locale).common;
  const localizedServices = services.map((service, index) => ({
    ...service,
    ...t.services[index],
  }));
  const hero = t.heroParallax;

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd(
          [{ name: locale === "fr" ? "Accueil" : "Home", path: "/" }],
          locale,
        )}
      />

      {/* HERO: 3D parallax of client projects */}
      <HeroParallax
        projects={buildParallaxProjects(locale)}
        copy={{
          titleLines: [...hero.titleLines],
          highlight: hero.highlight,
          intro: hero.intro,
          primaryCta: {
            label: hero.primaryCta.label,
            href: localizeHref(hero.primaryCta.href, locale),
          },
          secondaryCta: {
            label: hero.secondaryCta.label,
            href: localizeHref(hero.secondaryCta.href, locale),
          },
          visitLabel: hero.visitLabel,
        }}
      />

      {/* SERVICES TEASER */}
      <section className="bg-snow px-6 py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="mb-12 max-w-3xl">
            <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
              {t.servicesEyebrow}
            </span>
            <h2 className="text-[clamp(40px,6vw,56px)] font-bold leading-[1.07] tracking-[-0.016em]">
              {t.servicesTitle}
            </h2>
            <p className="mt-4 max-w-xl text-xl font-light text-graphite">
              {t.servicesText}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {localizedServices.map((s, i) => (
              <Reveal key={s.title} dir="zoom" delay={i * 0.1}>
                <TiltCard className="h-full rounded-[28px] bg-fog p-7">
                  <div className="mb-5 h-10 w-10">{s.icon}</div>
                  <h3 className="mb-2 text-2xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mb-4 text-[17px] text-graphite">{s.desc}</p>
                  <Link
                    href={localizeHref(s.href, locale)}
                    className="text-[17px] text-cobalt hover:underline"
                  >
                    {s.linkLabel} ›
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={localizeHref(t.servicesCta.href, locale)}
              className="inline-flex text-[17px] font-medium text-cobalt hover:underline"
            >
              {t.servicesCta.label} ›
            </Link>
            <span className="text-[15px] text-graphite">
              {t.servicesCta.hint}
            </span>
          </Reveal>
        </div>
      </section>

      {/* LOCAL / SERVICE AREA */}
      <section className="bg-fog px-6 py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal dir="left">
            <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
              {t.local.eyebrow}
            </span>
            <h2 className="text-[clamp(32px,4.5vw,44px)] font-bold leading-[1.1] tracking-[-0.016em]">
              {t.local.heading}
            </h2>
            <p className="mt-5 max-w-xl text-xl font-light leading-relaxed text-graphite">
              {t.local.text}
            </p>
            <Link
              href={localizeHref(t.local.cta.href, locale)}
              className="mt-6 inline-flex text-[17px] text-cobalt hover:underline"
            >
              {t.local.cta.label} ›
            </Link>
          </Reveal>
          <Reveal dir="right">
            <div className="rounded-[28px] bg-snow p-8">
              <ul className="flex flex-wrap gap-2">
                {[
                  "Montbéliard",
                  "Audincourt",
                  "Sochaux",
                  "Valentigney",
                  "Bethoncourt",
                  "Grand-Charmont",
                  "Bavans",
                  "Héricourt",
                  "Belfort",
                  "Doubs",
                ].map((town) => {
                  const href = townPages[town];
                  return (
                    <li key={town}>
                      {href ? (
                        <Link
                          href={localizeHref(href, locale)}
                          className="inline-flex rounded-full border border-cobalt/30 bg-fog px-4 py-2 text-sm text-cobalt transition-colors hover:border-cobalt hover:bg-snow"
                        >
                          {town}
                        </Link>
                      ) : (
                        <span className="inline-flex rounded-full border border-silver bg-fog px-4 py-2 text-sm text-slate">
                          {town}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>


      {/* ABOUT */}
      <section className="bg-fog px-6 py-32">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-20 md:grid-cols-2">
          <Reveal dir="left">
            <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
              {t.aboutEyebrow}
            </span>
            <h2 className="text-[clamp(32px,4.5vw,40px)] font-bold leading-[1.17] tracking-[-0.015em]">
              {t.aboutTitle}
            </h2>
            <p className="mt-4 max-w-xl text-xl font-light text-graphite">
              {t.aboutText}
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {t.bullets.map((r) => (
                <li key={r} className="flex items-center gap-3 text-[17px] text-slate">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
                    <path d="M5 12.5 L10 17.5 L19 7" stroke="#0071e3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal dir="right">
            <div className="rounded-[28px] bg-snow p-12">
              <div className="grid grid-cols-1 gap-10 text-center">
                {counters.map((c) => (
                  <div key={c.l.fr}>
                    <span className="block text-[40px] font-bold tracking-[-0.6px]">
                      <Counter target={c.target} suffix={c.suffix} />
                    </span>
                    <span className="mt-1 block text-sm text-graphite">
                      {c.l[locale]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-snow px-6 py-32 text-center">
        <Reveal>
          <span className="mb-3 block text-2xl font-semibold tracking-tight text-azure">
            {t.ctaEyebrow}
          </span>
          <h2 className="text-[clamp(48px,9vw,96px)] font-bold leading-[1.04] tracking-[-0.022em]">
            {t.ctaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-xl font-light">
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

export default function Home() {
  return <HomePage locale="fr" />;
}
