import React from 'react';

const TitleSection = () => {
  return (
    <div className="text-center space-y-4 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
      {/* Main Title */}
      <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight">
        Harvest
        <span className="block text-primary-200">Hub</span>
      </h1>

      {/* Subtitle */}
      <p className="text-white/90 text-lg md:text-xl font-medium max-w-md mx-auto px-4">
        Solusi Digital untuk Pertanian Modern Indonesia
      </p>

      {/* Feature Pills */}
      <div className="flex flex-wrap justify-center gap-3 pt-4">
        <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
          📦 Katalog Lengkap
        </span>
        <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
          🌱 Info Penyakit
        </span>
        <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
          ⚡ Mudah & Cepat
        </span>
      </div>
    </div>
  );
};

export default TitleSection;