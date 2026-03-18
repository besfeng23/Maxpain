import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { UserCircle, CheckCircle } from 'lucide-react';

const personnel = [
  {
    name: 'ATTY./PMGEN NAPOLEON R ESTILLES',
    title: 'Chairman / Chief Executive Officer',
    background: 'PNP (Ret.), Ph.D',
  },
  {
    name: 'ENS EDUARDO B CANDARE PN (RET)',
    title: 'President / Chief Operations Officer',
    background: '',
  },
];

const companyCredentials = [
  'BIR Certificate of Registration',
  'Bureau of Fire Protection Inspection Certificate',
  'DOLE Certificate of Registration',
  'DOLE No Pending Case',
  'MSMAP Certificate',
  'PAG-IBIG Registration',
  'PEZA Registration',
  'PhilGEPS Registration',
  'PhilHealth Registration',
  'PNP Accreditation',
  'SSS Registration',
];

export default function CredentialsPage() {
  return (
    <div className="bg-background text-text-main">
      {/* Section 1: Hero */}
      <section className="relative bg-surface py-24 md:py-32">
        <div className="container text-center">
          <h1 className="text-4xl md:text-6xl font-black text-text-main leading-tight mb-4">
            Leadership & Credentials
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-4xl mx-auto">
            Led by Former Law Enforcement. Fully Accredited by National Agencies.
          </p>
        </div>
      </section>

      {/* Section 2: Key Personnel */}
      <section className="py-24 bg-background">
        <div className="container">
          <h2 className="text-4xl font-black text-center mb-16">Key Personnel</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {personnel.map((person) => (
              <Card key={person.name} className="bg-text-main border-accent-gold/20 text-center flex flex-col shadow-lg">
                <CardHeader className="items-center pt-8">
                  <UserCircle className="w-24 h-24 text-accent-gold" />
                </CardHeader>
                <CardContent className="flex-grow flex flex-col items-center justify-center p-6">
                  <h3 className="text-xl font-bold text-background">{person.name}</h3>
                  <p className="text-accent-gold font-semibold mt-1">{person.title}</p>
                  {person.background && (
                    <p className="text-sm text-text-muted mt-2">{person.background}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Company Credentials */}
      <section className="py-24 bg-surface border-y border-border/50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-black">Official Company Credentials</h2>
            <p className="text-lg text-text-muted mt-4">
              Fully compliant and registered with all relevant government and industry bodies.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {companyCredentials.map((credential) => (
                <li key={credential} className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-lg text-text-muted">{credential}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Image */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="max-w-6xl mx-auto text-center">
             <h2 className="text-3xl font-black text-center mb-8">Official Company Credentials and Leadership</h2>
            <div className="aspect-video w-full rounded-lg overflow-hidden border border-border/50 shadow-lg relative mb-4">
              <Image
                src="https://picsum.photos/seed/credentials/1200/675"
                alt="Official Company Credentials and Leadership collage"
                data-ai-hint="documents certificates"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: CTA */}
      <section className="py-24 bg-surface border-t border-border/50">
        <div className="container text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg">
            <Link href="/contact">Request Security Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
