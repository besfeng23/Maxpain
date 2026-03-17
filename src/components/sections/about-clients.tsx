'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Landmark, Stethoscope, Briefcase } from 'lucide-react';

const clientCategories = [
  {
    icon: <Briefcase className="w-8 h-8 text-accent-gold" />,
    title: 'Commercial & Retail',
    clients: ['SM Prime Holdings Inc.', 'SM Mall Branches', 'SM Skyranch'],
  },
  {
    icon: <Landmark className="w-8 h-8 text-accent-gold" />,
    title: 'Government & Institutional',
    clients: ['PCSO (Main Office and multiple regional properties)'],
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-accent-gold" />,
    title: 'Healthcare',
    clients: ['Region 1 Medical Center (RIMC)', 'YGEIA Medical Center Inc.'],
  },
  {
    icon: <Building className="w-8 h-8 text-accent-gold" />,
    title: 'Corporate & Real Estate',
    clients: ['Amvel Land Development', 'Multinational Realty Dev. Corporation', 'Delta Broadcasting Inc.'],
  },
];

export function AboutClients() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-4">Trusted by National Leaders</h2>
          <p className="text-lg text-text-muted">
            Our footprint extends across the nation's most demanding sectors. D’Virthus is the trusted security partner for major national institutions, premium real estate developers, and critical healthcare facilities.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientCategories.map((category) => (
            <Card key={category.title} className="bg-surface border-border/50 flex flex-col">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-secondary rounded-full mb-4">
                  {category.icon}
                </div>
                <CardTitle className="text-xl text-text-main">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2 text-center">
                  {category.clients.map((client) => (
                    <li key={client} className="text-text-muted">{client}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
