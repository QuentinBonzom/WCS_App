import type { Metadata } from "next";
import { TextPage } from "@/components/sections/text-page";
import { legalNoticeContent } from "@/content/pages/legal";
import { buildPageMetadata, getSeoPage } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  getSeoPage("mentionsLegales", "en"),
  "en",
);

export default function Page() {
  return (
    <>
      <TextPage content={legalNoticeContent.en} locale="en" />
    </>
  );
}
