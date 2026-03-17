'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, UserCheck, Search, BrainCircuit } from 'lucide-react';

const services = [
  {
    icon: <Shield className="w-10 h-10 text-primary" />,
    title: 'Premium Guarding & Asset Protection',
    description: "We provide large-scale security deployments for the nation's most critical assets. Our highly disciplined, fully licensed security professionals are trained to protect commercial hubs, corporate headquarters, and sensitive healthcare facilities. We ensure operational continuity and asset integrity for clients like SM Malls and the PCSO through meticulous planning and unwavering on-site command.",
  },
  {
    icon: <UserCheck className="w-10 h-10 text-primary" />,
    title: 'VIP & Executive Protection',
    description: "For high-net-worth individuals, corporate executives, and visiting dignitaries, discretion is paramount. Our elite close-protection teams specialize in low-profile security, operating with the utmost professionalism. Services include comprehensive threat assessment, secure transport logistics, and counter-surveillance, ensuring the absolute safety and privacy of the principal.",
  },
  {
    icon: <Search className="w-10 h-10 text-primary" />,
    title: 'Detective & Investigative Services',
    description: "Our agency deploys specialized teams for complex intelligence gathering. We conduct overt and covert operations, including corporate fraud investigation, due diligence, employee background profiling, and technical surveillance. We deliver actionable intelligence, enabling our clients to make informed decisions and mitigate internal and external risks.",
  },
  {
    icon: <BrainCircuit className="w-10 h-10 text-primary" />,
    title: 'Intelligence & Risk Assessment',
    description: "Proactive threat neutralization is the cornerstone of modern security. Our experts conduct comprehensive site audits, vulnerability assessments, and penetration testing. We develop robust counterintelligence strategies to safeguard intellectual property and protect against industrial espionage, ensuring your corporate assets remain secure from emerging threats.",
  },
];

export function ServicesCoreGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service) => (
            <Card key={service.title} className="bg-transparent border-0 shadow-none">
              <CardHeader className="flex flex-row items-start gap-6 p-0 mb-6">
                <div className="flex-shrink-0">{service.icon}</div>
                <CardTitle className="text-2xl font-bold text-text-main leading-tight mt-1">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 pl-16">
                <p className="text-lg text-text-muted">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
