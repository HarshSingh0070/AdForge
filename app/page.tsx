import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { LiveDemo } from '@/components/LiveDemo';
import { HowItWorks } from '@/components/HowItWorks';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <LiveDemo />
      <HowItWorks />
      <Features />
      <Footer />
    </main>
  );
}
