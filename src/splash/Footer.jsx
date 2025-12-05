import React from 'react';

const Footer = () => {
  return (
    <div className="text-center space-y-2 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
      {/* Version */}
      <p className="text-white/70 text-sm">
        Versi 1.0.0
      </p>

      {/* Copyright */}
      <p className="text-white/60 text-xs">
        © 2024 HarvestHub. Semua hak dilindungi.
      </p>

      {/* Made with love */}
      <p className="text-white/50 text-xs flex items-center justify-center gap-1">
        Dibuat dengan <span className="text-red-400">❤️</span> untuk petani Indonesia
      </p>
    </div>
  );
};

export default Footer;