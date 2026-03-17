import { ServicesHero } from '@/components/sections/services-hero';
import { ServicesCoreGrid } from '@/components/sections/services-core-grid';
import { ServicesOperationalEdge } from '@/components/sections/services-operational-edge';
import { ServicesCta } from '@/components/sections/services-cta';

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesCoreGrid />
      <ServicesOperationalEdge />
      <ServicesCta />
    </>
  );
}
