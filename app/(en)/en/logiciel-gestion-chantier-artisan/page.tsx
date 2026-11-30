import type { Metadata } from "next";
import {
  ServiceLandingPage,
  serviceLandingMetadata,
} from "@/components/sections/service-landing-page";

export const metadata: Metadata = serviceLandingMetadata(
  "logicielGestionChantierArtisan",
  "en",
);

export default function EnglishLogicielGestionChantierArtisanPage() {
  return (
    <ServiceLandingPage pageKey="logicielGestionChantierArtisan" locale="en" />
  );
}
