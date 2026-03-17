'use client';
import { Target, Eye } from 'lucide-react';

export function AboutMissionVision() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Our Mission</h2>
            </div>
            <p className="text-lg text-text-muted">
              We are dedicated to providing highly efficient, quality-driven security solutions that neutralize risks before they materialize. Our mission is to safeguard families, employees, highly sensitive records, properties, and critical equipment with unwavering vigilance.
            </p>
          </div>
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-3 mb-4">
              <Eye className="w-8 h-8 text-secondary" />
              <h2 className="text-3xl font-bold">Our Vision</h2>
            </div>
            <p className="text-lg text-text-muted">
              Our vision is to remain the progressive, innovative leader in the Philippine security landscape—deploying advanced strategies and military-trained discipline to deliver the highest quality of professional service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
