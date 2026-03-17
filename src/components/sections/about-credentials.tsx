'use client';
import { CheckCircle } from 'lucide-react';

const credentials = [
  "SOSIA Accredited (Philippine National Police Supervisory Office for Security and Investigation Agency)",
  "PADPAO Member (Philippine Association of Detective and Protective Agency Inc.)",
  "PhilGEPS Platinum Membership",
  "PEZA Accredited (Philippine Economic Zone Authority)",
  "PSIS Member (Philippine Society for Industrial Security)",
  "Full Clearances: DOLE, BIR, SSS, PhilHealth, and PAG-IBIG"
];

export function AboutCredentials() {
  return (
    <section className="py-24 bg-surface">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-4">Unmatched Credentials & Compliance</h2>
          <p className="text-lg text-text-muted">
            Trust is built on rigorous accountability. D’Virthus operates with the highest level of government and industry accreditation, ensuring absolute compliance and operational excellence.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <ul className="space-y-6">
            {credentials.map((item, index) => (
              <li key={index} className="flex items-start gap-4 p-6 bg-background rounded-lg shadow-sm border border-border/50">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                    <p 
                        className="font-semibold text-text-main text-lg" 
                        dangerouslySetInnerHTML={{ 
                            __html: item.replace(/ \(([^)]+)\)/, ' <span style="font-weight: 400; color: var(--color-text-muted, #6B7280);">($1)</span>') 
                        }} 
                    />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
