import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/operations-grid";
import { AccreditationBanner } from "@/components/sections/credentials-grid";
import { HomepageServices } from "@/components/sections/operational-services";
import { HomepageOperations } from "@/components/sections/dispatch-contact";
import { TrustCheckpoint } from "@/components/sections/trust-checkpoint";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustCheckpoint />
      <AccreditationBanner />
      <TrustBar />
      <HomepageServices />
      <HomepageOperations />
    </>
  );
}
