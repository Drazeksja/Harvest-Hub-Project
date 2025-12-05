import React from 'react';
import {
  BackgroundPattern,
  FloatingElements,
  LoadingAnimation,
  LogoContainer,
  TitleSection,
  Footer
} from '../splash';

const SplashScreen = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <BackgroundPattern />
      
      {/* Floating Elements */}
      <FloatingElements />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen py-12 px-4">
        {/* Top Spacing */}
        <div className="flex-1" />

        {/* Logo & Title */}
        <div className="space-y-12">
          <LogoContainer />
          <TitleSection />
          <LoadingAnimation />
        </div>

        {/* Footer */}
        <div className="flex-1 flex items-end">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;