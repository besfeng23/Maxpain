import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const accreditations = [
  "PNP-SOSIA", "PADPAO", "DOLE (DO. 174)", "PhilGEPS Platinum", "PEZA", "PSIS"
];

const majorClients = [
  "SM Prime Holdings", "PCSO", "Region 1 Medical Center", "El Shaddai DWXI", "Olivarez College"
];

export function CredentialsGrid() {
  return (
    <section id="credentials" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <Card className="bg-background/80 border-border/50">
            <CardHeader>
              <CardTitle className="font-headline text-accent uppercase tracking-widest text-sm border-b border-border/50 pb-4">
                Government Accreditation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {accreditations.map((badge, idx) => (
                  <Badge key={idx} variant="secondary" className="justify-center py-4 text-center font-headline text-foreground font-semibold text-sm rounded-sm bg-muted hover:bg-muted">
                    {badge}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-background/80 border-border/50">
            <CardHeader>
              <CardTitle className="font-headline text-accent uppercase tracking-widest text-sm border-b border-border/50 pb-4">
                Trusted By Philippine Institutions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 pt-2">
                {majorClients.map((client, idx) => (
                  <li key={idx} className="flex items-center text-foreground/90 font-body text-lg">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-4 flex-shrink-0" />
                    {client}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
