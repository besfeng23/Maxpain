import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ServicesCta() {
  return (
    <section className="py-24 bg-background">
      <div className="container text-center">
        <h2 className="text-4xl font-black mb-4">Secure Your Operations Today</h2>
        <p className="text-lg text-text-muted max-w-3xl mx-auto mb-8">
          Partner with an agency that demands absolute compliance and operational excellence. Let us build a security framework tailored to your specific risk profile.
        </p>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg">
          <Link href="/contact">Request a Confidential Consultation</Link>
        </Button>
      </div>
    </section>
  );
}
