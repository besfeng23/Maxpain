'use client';
import { Mail, Phone, MapPin, Smartphone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const contactSections = [
    {
        title: 'Central Headquarters',
        icon: <MapPin className="w-8 h-8 text-primary" />,
        details: [
            { text: '#167 East 1st St., Angela Village, Talon 4' },
            { text: 'Las Piñas City, Philippines, 1749' },
            { text: '(Scan QR to locate via Google Maps)', isMuted: true },
        ],
    },
    {
        title: 'Command Lines (Landline)',
        icon: <Phone className="w-8 h-8 text-primary" />,
        details: [{ text: '(02) 8518-0865' }],
    },
    {
        title: 'Tactical Dispatch (Mobile)',
        icon: <Smartphone className="w-8 h-8 text-primary" />,
        details: [
            { text: 'Globe: (+63) 917-6787879 | (+63) 917-5643875' },
            { text: 'Smart: (+63) 999-8335308 | (+63) 925-552003' },
        ],
    },
    {
        title: 'Digital Communications',
        icon: <Mail className="w-8 h-8 text-primary" />,
        details: [
            { text: 'info@dvirthus.com', href: 'mailto:info@dvirthus.com' },
            { text: 'www.dvirthus.com', href: 'https://www.dvirthus.com' },
        ],
    },
];

export function ContactDetails() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black">Headquarters & Tactical Dispatch</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactSections.map((section) => (
                <Card key={section.title} className="bg-surface border-border/50 text-center flex flex-col">
                    <CardHeader className="items-center">
                        <div className="p-4 bg-primary/10 rounded-full mb-4">
                            {section.icon}
                        </div>
                        <CardTitle className="text-xl text-text-main">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow flex items-center justify-center">
                        <div className="space-y-2">
                        {section.details.map((detail, index) => (
                            <div key={index}>
                            {detail.href ? (
                                <a
                                href={detail.href}
                                className="text-text-muted hover:text-primary transition-colors"
                                >
                                {detail.text}
                                </a>
                            ) : (
                                <p className={detail.isMuted ? "text-sm text-text-muted/70" : "text-text-muted"}>{detail.text}</p>
                            )}
                            </div>
                        ))}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
