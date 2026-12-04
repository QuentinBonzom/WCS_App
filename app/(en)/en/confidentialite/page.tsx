import type { Metadata } from "next";
import { TextPage } from "@/components/sections/text-page";
import { privacyContent } from "@/content/pages/legal";
import { buildPageMetadata, getSeoPage } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  getSeoPage("confidentialite", "en"),
  "en",
);

export default function Page() {
  return (
    <>
      <TextPage content={privacyContent.en} locale="en" />
    </>
  );
}
