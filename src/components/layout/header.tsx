'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/credentials", label: "Credentials" },
  { href: "/services", label: "Services" },
  { href: "/operations", label: "Operations" },
  { href: "/recruitment", label: "Recruitment" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "border-b border-border/50 bg-background/80 backdrop-blur-lg" : "border-b border-transparent"
    )}>
      <div className="container flex h-28 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-4">
          <Image 
            src="/Logo.PNG"
            alt="D'Virthus Logo"
            width={80} 
            height={80} 
            className="rounded-full"
          />
          <span className="hidden font-serif text-2xl font-bold text-text-main sm:inline-block">
            D'Virthus
          </span>
        </Link>
        <nav className="hidden md:flex md:flex-1 items-center space-x-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={cn(
                "text-text-muted transition-colors hover:text-text-main",
                pathname === link.href && "text-text-main"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-white font-semibold">
            <Link href="/contact">Request Security Assessment</Link>
          </Button>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-surface">
                <nav className="grid gap-6 text-lg font-medium mt-8">
                  <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                     <Image 
                        src="/Logo.PNG"
                        alt="D'Virthus Logo"
                        width={40} 
                        height={40} 
                        className="rounded-full"
                      />
                    <span className="font-serif">D'Virthus</span>
                  </Link>
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-text-muted transition-colors hover:text-text-main">
                      {link.label}
                    </Link>
                  ))}
                   <Button asChild className="mt-4 bg-primary hover:bg-primary/90 text-white font-semibold">
                    <Link href="/contact">Request Security Assessment</Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
