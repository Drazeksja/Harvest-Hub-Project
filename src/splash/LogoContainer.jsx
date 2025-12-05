import React from 'react';

const LogoContainer = () => {
  return (
    <div className="flex flex-col items-center gap-6 animate-fadeIn">
      {/* Logo Circle dengan Gambar Actual */}
      <div className="relative">
        {/* Outer Ring - Animated */}
        <div className="absolute inset-0 w-32 h-32 border-4 border-white/30 rounded-full animate-ping" 
             style={{ animationDuration: '2s' }}></div>
        
        {/* Middle Ring */}
        <div className="absolute inset-0 w-32 h-32 border-4 border-white/50 rounded-full animate-pulse"></div>
        
        {/* Logo Circle dengan Image */}
        <div className="relative w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl p-4">
          <img 
            src="/LOGOHH.png" 
            alt="HarvestHub Logo" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Logo Badge */}
      <div className="px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
        <p className="text-white text-sm font-semibold">Platform Pertanian</p>
      </div>
    </div>
  );
};

export default LogoContainer;