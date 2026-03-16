import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const logo = PlaceHolderImages.find(p => p.id === 'logo');

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
  { href: "#inquire", label: "Inquire" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          {logo && (
            <Image 
              src={logo.imageUrl}
              alt={logo.description}
              width={40} 
              height={40} 
              className="rounded-full"
              data-ai-hint={logo.imageHint}
            />
          )}
          <span className="hidden font-bold sm:inline-block font-headline text-primary">
            D'Virthus Security
          </span>
        </Link>
        <nav className="hidden md:flex md:flex-1 items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-foreground/70 transition-colors hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild className="hidden md:inline-flex" variant="outline">
            <Link href="#inquire">Request Assessment</Link>
          </Button>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="grid gap-6 text-lg font-medium mt-8">
                  <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                     {logo && (
                        <Image 
                          src={logo.imageUrl}
                          alt={logo.description}
                          width={32} 
                          height={32} 
                          className="rounded-full"
                          data-ai-hint={logo.imageHint}
                        />
                      )}
                    <span>D'Virthus</span>
                  </Link>
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
