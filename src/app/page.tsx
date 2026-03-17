import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/operations-grid";
import { AccreditationStrip } from "@/components/sections/credentials-grid";
import { HomepageServices } from "@/components/sections/operational-services";
import { HomepageOperations } from "@/components/sections/dispatch-contact";
import { AiInquiryAssistant } from "@/components/sections/ai-inquiry-assistant";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <HomepageServices />
      <HomepageOperations />
      <AccreditationStrip />
      <AiInquiryAssistant />
    </>
  );
}
