"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Code2,
  Tag,
  FolderOpen,
  BookOpen,
  Mail,
  Languages,
  Phone,
} from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { HamburgerMenuOverlay } from "@/components/ui/hamburger-menu-overlay";
import {
  getDictionary,
  getLocaleFromPathname,
  localizedPath,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/seo/site";

function navItemsFor(locale: Locale) {
  const t = getDictionary(locale).nav;

  return [
    { name: t.home, url: localizedPath("/", locale), icon: Home },
    { name: t.services, url: localizedPath("/services", locale), icon: Code2 },
    { name: t.pricing, url: localizedPath("/tarifs", locale), icon: Tag },
    {
      name: t.projects,
      url: localizedPath("/projets", locale),
      icon: FolderOpen,
    },
    { name: t.blog, url: localizedPath("/blog", locale), icon: BookOpen },
    { name: t.contact, url: localizedPath("/contact", locale), icon: Mail },
  ];
}

function SiteBrand({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;

  return (
    <Link
      href={localizedPath("/", locale)}
      className="fixed left-3 top-3 z-[60] inline-flex items-center sm:left-5 sm:top-4"
      aria-label={t.brandAria}
    >
      <Image
        src="/logo-webcode-studio.png"
        alt=""
        width={1258}
        height={292}
        priority
        sizes="(min-width: 1024px) 172px, (min-width: 640px) 155px, 138px"
        className="h-8 w-auto object-contain sm:h-9 lg:h-10"
      />
    </Link>
  );
}

function LanguageSwitcher({
  locale,
  pathname,
}: {
  locale: Locale;
  pathname: string;
}) {
  const t = getDictionary(locale).nav;

  return (
    <div
      // Mobile: the language choice lives in the hamburger menu; the slot goes to the call button.
      className="fixed right-5 top-4 z-[65] hidden rounded-full border border-silver bg-white/70 p-1 shadow-[0_6px_24px_rgba(0,0,0,0.06)] backdrop-blur-lg backdrop-saturate-150 sm:block"
      aria-label={t.language}
      role="group"
    >
      {(["fr", "en"] as const).map((targetLocale) => {
        const active = targetLocale === locale;

        return (
          <Link
            key={targetLocale}
            href={switchLocalePath(pathname, targetLocale)}
            aria-current={active ? "page" : undefined}
            hrefLang={targetLocale}
            className={`inline-flex h-9 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors ${
              active
                ? "bg-ink text-white"
                : "text-ink/70 hover:bg-silver hover:text-ink"
            }`}
          >
            {targetLocale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}

/** Click-to-call: round icon on phones, full number on large screens. */
function CallButton({ locale }: { locale: Locale }) {
  const label =
    locale === "fr"
      ? `Appeler WebCode Studio au ${siteConfig.phoneDisplay}`
      : `Call WebCode Studio on ${siteConfig.phoneDisplay}`;
  const pill =
    "fixed top-4 z-[65] items-center rounded-full border border-silver bg-white/70 text-ink shadow-[0_6px_24px_rgba(0,0,0,0.06)] backdrop-blur-lg backdrop-saturate-150 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure";

  return (
    <>
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label={label}
        className={`${pill} right-[4.25rem] flex h-11 w-11 justify-center sm:hidden`}
      >
        <Phone size={18} aria-hidden="true" />
      </a>
      <a
        href={`tel:${siteConfig.phone}`}
        aria-label={label}
        className={`${pill} right-[7.75rem] hidden h-11 gap-2 px-4 text-sm font-semibold lg:flex`}
      >
        <Phone size={16} aria-hidden="true" className="text-azure" />
        {siteConfig.phoneDisplay}
      </a>
    </>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const t = getDictionary(locale).nav;
  const navItems = navItemsFor(locale);
  const otherLocale = locale === "fr" ? "en" : "fr";
  const mobileMenuItems = [
    ...navItems.map((item) => ({
      label: item.name,
      href: item.url,
      icon: <item.icon size={22} />,
    })),
    {
      label: otherLocale === "fr" ? "Français" : "English",
      href: switchLocalePath(pathname, otherLocale),
      icon: <Languages size={22} />,
    },
  ];

  return (
    <header>
      <SiteBrand locale={locale} />
      <LanguageSwitcher locale={locale} pathname={pathname} />
      <CallButton locale={locale} />

      {/* Desktop / tablet: tubelight pill */}
      <div className="hidden sm:block">
        <NavBar
          items={navItems}
          label={locale === "fr" ? "Navigation principale" : "Primary navigation"}
        />
      </div>

      {/* Mobile: hamburger overlay */}
      <div className="sm:hidden">
        <HamburgerMenuOverlay
          items={mobileMenuItems}
          overlayBackground="rgba(13, 22, 40, 0.97)"
          textColor="#ffffff"
          fontSize="xl"
          menuAlignment="center"
          enableBlur
          buttonColor="#1d1d1f"
          buttonTop="1rem"
          buttonRight="1rem"
          openLabel={t.openMenu}
          closeLabel={t.closeMenu}
        />
      </div>
    </header>
  );
}
