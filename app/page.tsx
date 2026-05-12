'use client';

import HeroSection from '@/components/HeroSection';
import QuickOrder from '@/components/QuickOrder';
import FeaturesCards from '@/components/FeaturesCards';

export default function Home() {
  return (
    <>
     
      {/* ✅ Background یوازې لاندې */}
      <div 
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/full-page-bg.jpeg')" }}
      >
        {/* Overlay */}
        <div className="relative z-10 min-h-screen ">
          
          {/* Hero */}
          <HeroSection />

          {/* Quick Order */}
          <div className="absolute bottom-6 left-0 px-6 md:px-12 lg:px-20">
            <QuickOrder />
          </div>

          {/* Features */}
          <div className="absolute bottom-6 right-0 px-6 md:px-12 lg:px-20">
            <FeaturesCards />
          </div>

        </div>
      </div>
    </>
  );
}