'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardList, PhoneCall, ShieldAlert, UsersRound } from 'lucide-react';

const pillars = [
  {
    icon: <ClipboardList className="w-10 h-10 text-primary" />,
    title: "24-Hour Roving Inspections",
    description: "Static defense is never enough. Our Mobile and Tactical Inspectors conduct unannounced, round-the-clock site audits. We rigorously evaluate physical readiness, uniform compliance, equipment functionality, and perimeter security to guarantee peak operational performance across all deployed locations.",
  },
  {
    icon: <PhoneCall className="w-10 h-10 text-primary" />,
    title: "Nightly Hourly Call Check-Ins",
    description: "Vigilance never sleeps. During night operations, all deployed personnel are mandated to execute hourly status reports to our Central Command. This strict protocol ensures unbroken alertness, absolute accountability, and immediate anomaly detection when it matters most.",
  },
  {
    icon: <ShieldAlert className="w-10 h-10 text-primary" />,
    title: "Rapid Emergency Response Team (RERT)",
    description: "Commanded by highly trained tactical officers, our RERT is on standby 24/7. Whether responding to localized physical threats, managing emergencies, or coordinating seamlessly with law enforcement, this elite unit ensures a swift, decisive resolution to any crisis.",
  },
  {
    icon: <UsersRound className="w-10 h-10 text-primary" />,
    title: "Daily Guard Mounting & Briefings",
    description: "Discipline is established before the shift begins. Every deployment is preceded by rigorous guard mounting. Personnel undergo strict inspections of uniforms, firearms, and paraphernalia, alongside critical intelligence briefings to ensure absolute alignment with client-specific protocols.",
  },
];

export function OperationsPillars() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-black">The 4 Pillars of D'Virthus Operations</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="bg-transparent border-0 shadow-none">
              <CardHeader className="flex flex-row items-start gap-6 p-0 mb-6">
                <div className="flex-shrink-0">{pillar.icon}</div>
                <CardTitle className="text-2xl font-bold text-text-main leading-tight mt-1">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 md:pl-16">
                <p className="text-lg text-text-muted">{pillar.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
