'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Radio, ClipboardCheck, PhoneCall } from 'lucide-react';
import Image from 'next/image';

const edgeItems = [
  {
    icon: <Radio className="w-8 h-8 text-accent-gold" />,
    title: '24/7 Command Center Monitoring',
    description: 'Centralized oversight ensures real-time intelligence and coordination.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent-gold" />,
    title: 'Rapid Emergency Response Teams',
    description: 'Strategically positioned teams to handle any escalation with speed and precision.',
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-accent-gold" />,
    title: 'Daily Guard Mounting & Strict Inspections',
    description: 'Upholding the highest standards of discipline, appearance, and readiness.',
  },
  {
    icon: <PhoneCall className="w-8 h-8 text-accent-gold" />,
    title: 'Nightly Hourly Call Check-ins',
    description: 'Constant communication protocols to guarantee absolute vigilance on post.',
  },
];

export function ServicesOperationalEdge() {
  return (
    <section className="py-24 bg-surface border-y border-border/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-4">The D'Virthus Operational Edge</h2>
          <p className="text-lg text-text-muted">
            Our methodology is built on a foundation of military precision, constant vigilance, and proactive protocols. We execute flawlessly to ensure your peace of mind.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {edgeItems.map((item) => (
            <Card key={item.title} className="bg-background border-border/50 text-center">
              <CardHeader className="items-center">
                <div className="p-4 bg-secondary rounded-full mb-4">
                  {item.icon}
                </div>
                <CardTitle className="text-xl text-text-main">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-text-muted">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
