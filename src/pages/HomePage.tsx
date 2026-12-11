import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { BrandIntroSection } from '../components/sections/BrandIntroSection';
import { SignatureMenuSection } from '../components/sections/SignatureMenuSection';
import { CoffeeTeaSection } from '../components/sections/CoffeeTeaSection';
import { PawFriendlySection } from '../components/sections/PawFriendlySection';
import { GallerySection } from '../components/sections/GallerySection';
import { LocationSection } from '../components/sections/LocationSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <SignatureMenuSection />
      <CoffeeTeaSection />
      <PawFriendlySection />
      <GallerySection />
      <LocationSection />
    </>
  );
}
