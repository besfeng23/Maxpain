import { ShieldCheck } from "lucide-react";

const accreditations = [
  "PNP-SOSIA", "PADPAO", "PhilGEPS Platinum", "PEZA"
];

export function AccreditationBanner() {
  return (
    <section id="credentials" className="py-12 bg-surface border-y border-border/50">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-sm font-semibold text-text-muted tracking-widest uppercase mb-6">
          Certified & Fully Compliant
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-12">
          {accreditations.map((name) => (
            <div key={name} className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-accent-gold" />
                <p className="font-semibold text-text-main text-base md:text-lg">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccreditationBanner;
