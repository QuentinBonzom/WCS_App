import type { Metadata } from "next";
import {
  ServiceLandingPage,
  serviceLandingMetadata,
} from "@/components/sections/service-landing-page";

export const metadata: Metadata = serviceLandingMetadata(
  "logicielGestionChantierArtisan",
  "fr",
);

export default function LogicielGestionChantierArtisanPage() {
  return (
    <ServiceLandingPage pageKey="logicielGestionChantierArtisan" locale="fr" />
  );
}
