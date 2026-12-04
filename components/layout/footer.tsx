"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  getDictionary,
  getLocaleFromPathname,
  localizedPath,
} from "@/lib/i18n";

const linkCls =
  "inline-flex min-h-6 items-center text-xs text-white/80 transition-colors hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function Footer() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const t = getDictionary(locale).footer;
  const p = (path: string) => localizedPath(path, locale);

  const columns = [
    {
      title: t.expertise,
      links: [
        { href: p("/creation-site-internet-montbeliard"), label: t.webCreation },
        { href: p("/applications-metier-montbeliard"), label: t.mobileApps },
        { href: p("/services"), label: t.uiUx },
        { href: p("/projets"), label: t.projects },
        { href: p("/a-propos"), label: t.about },
        { href: p("/blog"), label: "Blog" },
      ],
    },
    {
      title: t.searches,
      links: [
        {
          href: p("/creation-site-internet-montbeliard"),
          label: t.localWebCreation,
        },
        {
          href: p("/creation-site-internet-belfort"),
          label: t.localWebCreationBelfort,
        },
        { href: p("/agence-web-montbeliard"), label: t.localAgency },
        { href: p("/creation-site-vitrine"), label: t.showcaseWebsite },
        { href: p("/logiciel-gestion-chantier-artisan"), label: t.jobSiteSoftware },
        { href: p("/refonte-site-internet-montbeliard"), label: t.redesign },
        { href: p("/tarifs"), label: t.pricing },
      ],
    },
  ];

  return (
    <footer className="bg-[#00458c] pt-12 text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 py-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/logo-webcode-studio.png"
            alt="WebCode Studio"
            width={1258}
            height={292}
            className="h-9 w-auto object-contain brightness-0 invert"
          />
          <p className="my-3 max-w-[40ch] text-xs leading-relaxed text-white/80">
            {t.description}
          </p>
          <a
            href="https://www.instagram.com/webcode_studio/"
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="WebCode Studio sur Instagram"
            className={`${linkCls} gap-2`}
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            @webcode_studio
          </a>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white">
              {col.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {col.links.map((link, i) => (
                <li key={`${link.href}-${i}`}>
                  <Link href={link.href} className={linkCls}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="flex flex-col gap-2">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-white">
            {t.contact}
          </h2>
          <span className="text-xs text-white/80">{t.internationalClients}</span>
          <a href="mailto:contact@webcodestudio.fr" className={linkCls}>
            contact@webcodestudio.fr
          </a>
          <a href="tel:+33610306899" className={linkCls}>
            06 10 30 68 99
          </a>
          <span className="text-xs text-white/80">{t.response}</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] border-t border-white/20 px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="text-xs text-white/80">
            © 2026 WebCode Studio · Quentin Bonzom. {t.rights}
          </p>
          <nav aria-label={t.legalNav} className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href={p("/mentions-legales")} className={linkCls}>
              {t.legalNotice}
            </Link>
            <Link href={p("/confidentialite")} className={linkCls}>
              {t.privacy}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
