import type { Metadata } from "next";
import { TextPage } from "@/components/sections/text-page";
import { legalNoticeContent } from "@/content/pages/legal";
import { buildPageMetadata, getSeoPage } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  getSeoPage("mentionsLegales", "fr"),
  "fr",
);

export default function Page() {
  return (
    <>
      <TextPage content={legalNoticeContent.fr} locale="fr" />
    </>
  );
}
