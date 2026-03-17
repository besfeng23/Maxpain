import Image from 'next/image';

export function HomepageOperations() {
  return (
    <section className="bg-surface py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video lg:aspect-auto lg:h-[500px] rounded-lg overflow-hidden">
             <Image 
                src="/briefing.jpg"
                alt="Operational Briefing"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
          </div>
          <div>
            <h2 className="text-4xl font-black mb-6">Operational Discipline & Command</h2>
            <p className="text-lg text-text-muted mb-8">
              Our operations are built on a foundation of military precision, constant vigilance, and rapid response capabilities, ensuring a proactive security posture 24/7.
            </p>
            <ul className="space-y-4 font-medium">
                <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-gold rounded-full" />
                    <span>24-Hour Roving Inspection</span>
                </li>
                 <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-gold rounded-full" />
                    <span>Nightly Hourly Call Check-ins</span>
                </li>
                 <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-gold rounded-full" />
                    <span>Rapid Emergency Response Team</span>
                </li>
                 <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-gold rounded-full" />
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
