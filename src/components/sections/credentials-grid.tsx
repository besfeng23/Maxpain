import { Badge } from "@/components/ui/badge";

const accreditations = [
  "PNP-SOSIA", "PADPAO", "DOLE (DO. 174)", "PhilGEPS Platinum", "PEZA"
];

export function AccreditationStrip() {
  return (
    <section id="credentials" className="py-20 bg-surface">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Fully Accredited & Certified</h2>
        <p className="text-text-muted mb-10 max-w-2xl mx-auto">
            We operate in full compliance with all government regulations, ensuring our services meet the highest standards of legality and professionalism.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          {accreditations.map((name, idx) => (
            <div key={idx} className="bg-background border border-border/50 rounded-md px-6 py-3">
                <p className="font-semibold text-text-main text-lg">{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccreditationStrip;
