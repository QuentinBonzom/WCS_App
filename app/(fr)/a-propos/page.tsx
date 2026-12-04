import type { Metadata } from "next";
import { TextPage } from "@/components/sections/text-page";
import { JsonLd } from "@/components/ui/json-ld";
import { aboutContent } from "@/content/pages/legal";
import { buildPageMetadata, getSeoPage, personJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  getSeoPage("aPropos", "fr"),
  "fr",
);

export default function Page() {
  return (
    <>
      <JsonLd data={personJsonLd("fr")} />
      <TextPage content={aboutContent.fr} locale="fr" />
    </>
  );
}
