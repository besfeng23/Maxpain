import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, UserCheck, Search, Eye } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

const services = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent-gold" />,
    title: 'Professional Guard Services',
    description: 'Highly-trained, licensed personnel with military-grade discipline.',
  },
  {
    icon: <UserCheck className="w-8 h-8 text-accent-gold" />,
    title: 'VIP Security',
    description: 'Discreet, elite close protection and route security for high-profile individuals.',
  },
  {
    icon: <Search className="w-8 h-8 text-accent-gold" />,
    title: 'Overt & Covert Investigation',
    description: 'Specialized investigative services, surveillance, and corporate intelligence.',
  },
  {
    icon: <Eye className="w-8 h-8 text-accent-gold" />,
    title: 'Intelligence & Counterintelligence',
    description: 'Proactive measures to identify threats, prevent espionage, and protect your assets.',
  },
];

export function HomepageServices() {
  return (
    <section id="services" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-4">
            A Spectrum of Elite Security Solutions
          </h2>
          <p className="text-lg text-text-muted">
            From uniformed presence to discreet intelligence operations, we provide comprehensive security tailored to your unique risk profile.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service) => (
            <Card key={service.title} className="bg-background border-border/50 hover:border-accent-gold/50 transition-colors duration-300 group text-center flex flex-col shadow-sm hover:shadow-xl">
              <CardHeader className="items-center">
                <div className="p-4 bg-secondary rounded-full mb-4">
                    {service.icon}
                </div>
                <CardTitle className="text-xl text-text-main">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-text-muted px-2">{service.description}</p>
              </CardContent>
            </Card>
          ))}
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
