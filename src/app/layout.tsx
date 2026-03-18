import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { AnnouncementBar } from '@/components/layout/announcement-bar';

export const metadata: Metadata = {
  title: "D'Virthus Security & Investigation Agency Inc.",
  description: "Professional Security & Investigation Services You Can Trust. Elite security, investigative, and intelligence services across the Philippines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700&family=Playfair+Display:wght@400;700;900&display=swap" rel="stylesheet" />
        <link rel="icon" href="/Logo.PNG" type="image/png" />
      </head>
      <body className="font-sans">
        <AnnouncementBar />
        <Header />
        <main className="bg-background">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
