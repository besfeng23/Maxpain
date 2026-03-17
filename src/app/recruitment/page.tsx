import { RecruitmentHero } from '@/components/sections/recruitment-hero';
import { RecruitmentVetting } from '@/components/sections/recruitment-vetting';
import { RecruitmentQualifications } from '@/components/sections/recruitment-qualifications';
import { RecruitmentDevelopment } from '@/components/sections/recruitment-development';
import { RecruitmentCta } from '@/components/sections/recruitment-cta';

export default function RecruitmentPage() {
  return (
    <>
      <RecruitmentHero />
      <RecruitmentVetting />
      <RecruitmentQualifications />
      <RecruitmentDevelopment />
      <RecruitmentCta />
    </>
  );
}
