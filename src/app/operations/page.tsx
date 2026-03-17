import { OperationsHero } from "@/components/sections/operations-hero";
import { OperationsPillars } from "@/components/sections/operations-pillars";
import { OperationsIntegration } from "@/components/sections/operations-integration";
import { OperationsCta } from "@/components/sections/operations-cta";

export default function OperationsPage() {
  return (
    <>
      <OperationsHero />
      <OperationsPillars />
      <OperationsIntegration />
      <OperationsCta />
    </>
  );
}
