import { AboutHero } from '@/components/sections/about-hero';
import { AboutMissionVision } from '@/components/sections/about-mission-vision';
import { AboutCredentials } from '@/components/sections/about-credentials';
import { AboutClients } from '@/components/sections/about-clients';
import { TrustBar } from '@/components/sections/operations-grid';
import { AccreditationStrip } from '@/components/sections/credentials-grid';


export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutMissionVision />
      <AboutCredentials />
      <AccreditationStrip />
      <AboutClients />
      <TrustBar />
    </>
  );
}
