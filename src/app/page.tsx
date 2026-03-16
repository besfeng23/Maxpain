import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { CredentialsGrid } from "@/components/sections/credentials-grid";
import { OperationalServices } from "@/components/sections/operational-services";
import { DispatchContact } from "@/components/sections/dispatch-contact";
import { ServiceRequestForm } from "@/components/sections/service-request-form";
import { AiInquiryAssistant } from "@/components/sections/ai-inquiry-assistant";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <OperationalServices />
        <CredentialsGrid />
        <DispatchContact />
        <ServiceRequestForm />
        <AiInquiryAssistant />
      </main>
      <Footer />
    </div>
  );
}
