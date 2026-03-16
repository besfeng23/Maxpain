import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import OperationsGrid from "@/components/sections/operations-grid";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <OperationsGrid />
      </main>
      <Footer />
    </div>
  );
}
