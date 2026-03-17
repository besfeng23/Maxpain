import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, UserCheck, Search, Eye } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import Image from 'next/image';

const services = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent-gold" />,
    title: 'Professional Guard Services',
    description: 'Highly-trained, licensed security personnel for any establishment.',
  },
  {
    icon: <UserCheck className="w-8 h-8 text-accent-gold" />,
    title: 'VIP Security',
    description: 'Discreet and professional close protection for high-profile individuals.',
  },
  {
    icon: <Search className="w-8 h-8 text-accent-gold" />,
    title: 'Overt & Covert Investigation',
    description: 'Specialized investigative services for corporate and private matters.',
  },
  {
    icon: <Eye className="w-8 h-8 text-accent-gold" />,
    title: 'Intelligence & Counterintelligence',
    description: 'Proactive measures to identify threats and protect your assets.',
  },
];

export function HomepageServices() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-4">
            A Spectrum of Elite Security Solutions
          </h2>
          <p className="text-lg text-text-muted">
            From uniformed presence to discreet intelligence operations, we provide comprehensive security tailored to your unique risk profile.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="bg-surface border-border/50 hover:border-accent-gold/50 transition-colors duration-300 group text-center flex flex-col">
                <CardHeader className="items-center">
                  <div className="p-4 bg-secondary rounded-full mb-4">
                      {service.icon}
                  </div>
                  <CardTitle className="text-xl text-text-main">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-text-muted">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
           <div className="relative min-h-[500px] rounded-lg overflow-hidden order-first lg:order-last">
              <Image
                src="/radio.jpg"
                alt="Tactical Radio Communications"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
           </div>
        </div>

        <div className="text-center">
            <Button asChild size="lg" variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold/10 hover:text-accent-gold px-10 py-7 text-lg">
                <Link href="/services">View All Services</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

export default HomepageServices;
