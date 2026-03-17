import Image from 'next/image';

export function AboutHero() {
  return (
    <section className="relative bg-surface py-24 md:py-32">
      <div className="container text-center">
        <h1 className="text-4xl md:text-6xl font-black text-text-main leading-tight mb-4">
          A Decade of Elite Protection
        </h1>
        <p className="text-lg md:text-xl text-text-muted max-w-4xl mx-auto">
          For 10 years, D’Virthus Security & Investigation Agency Inc. has stood at the forefront of the Philippine security sector, delivering exceptional services with an unwavering commitment to discipline and uncompromising standards.
        </p>
      </div>
    </section>
  );
}
