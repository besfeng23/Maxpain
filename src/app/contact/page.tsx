import { ContactHero } from '@/components/sections/contact-hero';
import { ContactDetails } from '@/components/sections/contact-details';
import { ContactForm } from '@/components/sections/contact-form';
import { ContactMap } from '@/components/sections/contact-map';

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactDetails />
      <ContactForm />
      <ContactMap />
    </>
  );
}
