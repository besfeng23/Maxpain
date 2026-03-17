'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const qualificationCategories = [
  {
    title: 'Statutory & Legal Clearances',
    description: 'Absolute background transparency is non-negotiable. Applicants must present:',
    items: [
      'Valid NBI Clearance',
      'Police Clearance',
      'Court Clearance',
      'Barangay Clearance',
    ],
  },
  {
    title: 'Psychological & Physical Readiness',
    description: 'Our personnel must be equipped to handle high-pressure environments.',
    items: [
      'Mandatory Neuro-Psychiatric Clearance',
      'Comprehensive Drug Testing Certificate',
      'Strict adherence to physical fitness, height, and weight parameters',
    ],
  },
  {
    title: 'Licensing & Professional Training',
    description: 'We strictly enforce government and industry compliance.',
    items: [
      'Valid SOSIA Security Guard License',
      'Certificate of Pre-Licensing Training Course completion',
      'High School Diploma or College Level credentials',
    ],
  },
];

export function RecruitmentQualifications() {
  return (
    <section className="py-24 bg-surface border-y border-border/50">
      <div className="container">
         <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black">Mandatory Qualifications & Clearances</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {qualificationCategories.map((category) => (
            <Card key={category.title} className="bg-background border-border/50 flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl text-text-main">{category.title}</CardTitle>
                <p className="text-sm text-text-muted pt-2">{category.description}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="text-text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
