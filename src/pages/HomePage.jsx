import React from 'react';
import {
  HeroSection,
  FeaturedObatSection,
  FeaturedAlatSection,
  FeaturedPenyakitSection
} from '../components/home';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedObatSection />
      <FeaturedAlatSection />
      <FeaturedPenyakitSection />
    </div>
  );
};

export default HomePage;