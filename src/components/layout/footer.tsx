import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-surface">
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 text-center md:text-left">
          <div className="lg:col-span-1 flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <Image 
                src="/Logo.PNG"
                alt="D'Virthus Logo"
                width={48} 
                height={48} 
                className="rounded-full"
              />
              <span className="font-serif text-2xl font-bold text-text-main">
                D'Virthus
              </span>
            </Link>
            <p className="text-sm text-text-muted">
              Uncompromising Security & Investigation Services.
            </p>
          </div>
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-serif text-lg text-accent-gold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/about" className="text-text-muted hover:text-text-main">About Us</Link></li>
                  <li><Link href="/services" className="text-text-muted hover:text-text-main">Our Services</Link></li>
                  <li><Link href="/recruitment" className="text-text-muted hover:text-text-main">Careers</Link></li>
                  <li><Link href="/contact" className="text-text-muted hover:text-text-main">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-lg text-accent-gold mb-4">Contact Info</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3 justify-center md:justify-start">
                    <MapPin className="w-4 h-4 text-accent-gold mt-1 flex-shrink-0" />
                    <span className="text-text-muted">#167 East 1st St., Angela Village, Talon 4, Las Piñas City</span>
                  </li>
                  <li className="flex items-start gap-3 justify-center md:justify-start">
                    <Phone className="w-4 h-4 text-accent-gold mt-1 flex-shrink-0" />
                    <span className="text-text-muted">(02) 8518-0865</span>
                  </li>
                  <li className="flex items-start gap-3 justify-center md:justify-start">
                    <Mail className="w-4 h-4 text-accent-gold mt-1 flex-shrink-0" />
                    <a href="mailto:info@dvirthus.com" className="text-text-muted hover:text-text-main">info@dvirthus.com</a>
                  </li>
                </ul>
              </div>
               <div>
                <h3 className="font-serif text-lg text-accent-gold mb-4">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="text-text-muted hover:text-text-main">Privacy Policy</Link></li>
                  <li><Link href="#" className="text-text-muted hover:text-text-main">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-text-muted">
          <p>© {new Date().getFullYear()} D'Virthus Security & Investigation Agency Inc. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
