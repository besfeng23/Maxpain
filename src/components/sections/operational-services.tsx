import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    title: 'Manned Security Services',
    description: 'Professionally trained and licensed security guards for corporate, commercial, and residential establishments.',
    image: PlaceHolderImages.find(p => p.id === 'service-guard'),
  },
  {
    title: 'Command & Control Center',
    description: '24/7 monitoring and dispatch operations, ensuring rapid response to any incident.',
    image: PlaceHolderImages.find(p => p.id === 'service-command-center'),
  },
  {
    title: 'K-9 Security Unit',
    description: 'Highly trained K-9 teams for explosive detection, narcotics sniffing, and patrol duties.',
    image: PlaceHolderImages.find(p => p.id === 'service-k9'),
  },
];

export function OperationalServices() {
  const fleetImage = PlaceHolderImages.find(p => p.id === 'fleet');
  
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline text-foreground mb-4">
            Our Core Operational Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We provide a comprehensive suite of security solutions, leveraging advanced technology and highly-trained personnel to protect your assets.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service) => (
            <Card key={service.title} className="overflow-hidden bg-card border-border/50 hover:border-primary/50 transition-colors duration-300 group">
              {service.image && (
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={service.image.imageUrl}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={service.image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="relative rounded-lg overflow-hidden min-h-[400px] flex items-center">
            <div className="absolute inset-0 bg-fleet-pattern bg-cover bg-center" data-ai-hint="patrol vehicles" />
            <div className="relative p-8 md:p-16 text-white z-10">
                <h3 className="text-3xl md:text-5xl font-headline max-w-lg text-foreground">
                    Mobile Patrol & <span className="text-primary">Rapid Response Fleet</span>
                </h3>
                <p className="mt-4 max-w-md text-lg text-foreground/80">
                    Our fleet is on standby 24/7, ready to respond to alarms, conduct patrols, and provide emergency assistance.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
}
