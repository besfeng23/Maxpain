import { MapPin, Phone, Mail } from 'lucide-react';

export function DispatchContact() {
  return (
    <section id="contact" className="bg-secondary/20 text-foreground py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-headline text-primary mb-8">Command Center</h2>
          <div className="space-y-8 font-body font-light">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-primary/80 text-sm uppercase tracking-wider mb-1 font-semibold">Headquarters</h3>
                <p className="text-lg text-muted-foreground">
                  #167 East 1st St., Angela Village, <br />
                  Talon 4, Las Piñas City, <br />
                  Metro Manila, Philippines 1749
                </p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-primary/80 text-sm uppercase tracking-wider mb-1 font-semibold">24/7 Dispatch Lines</h3>
                <p className="text-lg text-muted-foreground">
                  (02) 8518-0865 <br />
                  +63 917 678 7879 (Globe) <br />
                  +63 999 833 5308 (Smart)
                </p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-primary/80 text-sm uppercase tracking-wider mb-1 font-semibold">Digital Inquiries</h3>
                <p className="text-lg text-muted-foreground hover:text-primary transition-colors">
                  <a href="mailto:info@dvirthus.com">info@dvirthus.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-card p-2 rounded-lg h-80 md:h-[450px] flex items-center justify-center border border-border/50">
             <div className="w-full h-full bg-muted text-muted-foreground flex items-center justify-center font-headline text-center p-4 rounded">
                Interactive Map & QR Scanner Zone
             </div>
        </div>
      </div>
    </section>
  );
}
