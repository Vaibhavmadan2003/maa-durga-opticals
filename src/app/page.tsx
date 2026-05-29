'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(true);

  return (
    <div className={`min-h-screen ${isLoaded ? 'animate-fadeInUp' : 'opacity-0'}`}>
      <Header />
      <Hero />
      <Services />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}