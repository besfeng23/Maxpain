import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center bg-background overflow-hidden">
      {/* Background glow and cinematic image overlay */}
      <div className="absolute inset-0 bg-glow-gradient z-0" />
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-luminosity">
        <Image 
          src="/main-formation.png" // Assumes you renamed your main hero image in the public folder
          alt="D'Virthus Guards Formation"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      {/* Fade to black gradient at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent z-10" />

      <div className="relative z-20 max-w-5xl mx-auto px-6 flex flex-col items-center text-center mt-12">
        {/* Strictly pulling from public/logo.png */}
        <div className="relative w-48 h-48 mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
          <Image 
            src="/logo.png" 
            alt="D'Virthus Security Agency" 
            fill
            className="object-contain"
            priority
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-sans font-bold text-text-main tracking-tighter leading-[1.1] mb-6">
          Uncompromising Security. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-accent">
            Absolute Authority.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-light tracking-wide mb-10">
          Providing elite protection, intelligence, and risk management for Philippine enterprises. 
          Accredited by PNP-SOSIA and PADPAO.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="px-8 py-4 bg-brand-accent text-white text-sm font-semibold tracking-widest uppercase rounded hover:bg-red-600 transition-all duration-300 shadow-[0_0_20px_rgba(229,62,62,0.3)]">
            Deploy Personnel
          </button>
          <button className="px-8 py-4 bg-transparent border border-borderline text-text-main text-sm font-semibold tracking-widest uppercase rounded hover:bg-white/5 transition-all duration-300 backdrop-blur-md">
            View Capabilities
          </button>
        </div>
      </div>
    </section>
  );
}
