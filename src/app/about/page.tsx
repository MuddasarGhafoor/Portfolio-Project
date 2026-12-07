// src/app/about/page.tsx

import About from '@/components/main/About';
import Stats from '@/components/main/Stats';
import ServicesSection from '@/components/main/ServicesSection';
import Testimonials from '@/components/main/Testimonials';
import Journey from '@/components/main/Journey';
import data from '@/lib/data.json';

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <About />
      <Stats />
      <ServicesSection services={data.services} />
      <Testimonials />
      <Journey />
    </main>
  );
}