import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-[700px] flex items-center bg-background">
      <div className="absolute inset-0 bg-glow-gradient z-0" />
      <div className="absolute top-0 right-0 h-full w-1/2 opacity-10 z-0">
         <Image 
            src="/Logo.PNG" 
            alt="D'Virthus Security Agency Watermark" 
            fill
            className="object-contain object-center"
            priority
            sizes="50vw"
          />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto md:mx-0 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-black text-text-main leading-tight mb-6">
            Elite Protection. <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Absolute Vigilance.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl font-light mb-10 mx-auto md:mx-0">
            Providing uncompromising security, investigative, and intelligence services across the Philippines for over a decade. We neutralize risks before they materialize.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg">
                <Link href="/contact">Request Risk Assessment</Link>
            </Button>
             <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white px-10 py-7 text-lg">
                <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;
