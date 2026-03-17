import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

export function HomepageOperations() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-video lg:aspect-auto lg:h-[550px] rounded-lg overflow-hidden shadow-2xl">
             <Image 
                src="https://picsum.photos/seed/commandcenter/1200/800"
                alt="D'Virthus Security Command Center"
                data-ai-hint="command center control room"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
          </div>
          <div>
            <h2 className="text-4xl font-black mb-6">Operational Discipline & Command</h2>
            <p className="text-lg text-text-muted mb-8">
              Our operations are built on a foundation of military precision, constant vigilance, and rapid response capabilities, ensuring a proactive security posture 24/7.
            </p>
            <ul className="space-y-4">
                <li className="flex items-center gap-4 text-lg">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span>24-Hour Roving Inspection</span>
                </li>
                 <li className="flex items-center gap-4 text-lg">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span>Nightly Hourly Call Check-ins</span>
                </li>
                 <li className="flex items-center gap-4 text-lg">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span>Rapid Emergency Response Team</span>
                </li>
                 <li className="flex items-center gap-4 text-lg">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span>Daily Guard Mounting & Briefing</span>
                </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomepageOperations;
