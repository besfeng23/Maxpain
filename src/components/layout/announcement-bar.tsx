import { ShieldCheck } from 'lucide-react';

export function AnnouncementBar() {
  return (
    <div className="bg-surface py-2 text-center text-sm font-medium text-text-muted border-b border-border/50">
      <div className="container flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-accent-gold" />
        <p>Trusted by major institutions. Fully accredited and led by former law enforcement.</p>
      </div>
    </div>
  );
}
