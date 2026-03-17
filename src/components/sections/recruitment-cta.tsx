import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function RecruitmentCta() {
  return (
    <section className="py-24 bg-surface border-t border-border/50">
      <div className="container text-center">
        <h2 className="text-4xl font-black mb-4">Step Up to the Command</h2>
        <p className="text-lg text-text-muted max-w-3xl mx-auto mb-8">
          Ready to meet the standard? Submit your credentials to our tactical command for review.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg">
            <Link href="/contact">Submit Application & Credentials</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white px-10 py-7 text-lg">
            <Link href="/contact#map">View Headquarters Map</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
