import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const logo = PlaceHolderImages.find(p => p.id === 'logo');

export function Hero() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center bg-no-repeat z-0" data-ai-hint="guard formation" />
      <div className="absolute inset-0 bg-background/70 z-10" />

      <div className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center">
        {logo && (
          <Image 
            src={logo.imageUrl} 
            alt={logo.description}
            width={180} 
            height={180} 
            className="mb-8 drop-shadow-2xl"
            data-ai-hint={logo.imageHint}
            priority
          />
        )}
        <h1 className="text-4xl md:text-6xl font-headline text-foreground leading-tight mb-4 tracking-wide">
          Uncompromising Security for <br className="hidden md:block" />
          <span className="text-primary">Philippine Enterprises</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-body font-light mb-10">
          Over a decade of elite protection, intelligence, and risk management. 
          Fully accredited by PNP-SOSIA and PADPAO.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button asChild size="lg" className="font-bold tracking-wide rounded-sm px-8 py-4 h-auto">
            <Link href="#inquire">REQUEST ASSESSMENT</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-bold tracking-wide rounded-sm border-primary text-primary hover:bg-primary/10 hover:text-primary px-8 py-4 h-auto">
            <Link href="#credentials">VIEW ACCREDITATIONS</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
