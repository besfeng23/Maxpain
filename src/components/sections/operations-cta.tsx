import { Button } from "@/components/ui/button";
import Link from "next/link";

export function OperationsCta() {
  return (
    <section className="py-24 bg-background">
      <div className="container text-center">
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg">
          <Link href="/contact">Request a Tactical Security Audit</Link>
        </Button>
      </div>
    </section>
  );
}
