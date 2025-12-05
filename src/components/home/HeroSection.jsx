import React from 'react';
import { Search, TrendingUp, Shield, Package } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 animate-fadeIn">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Platform Pertanian Terpercaya</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fadeIn">
            Solusi Lengkap untuk
            <span className="block text-primary-200">Pertanian Modern</span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-primary-100 mb-8 leading-relaxed animate-fadeIn">
            Temukan katalog obat pertanian, alat berkebun, dan informasi lengkap tentang penyakit tanaman dalam satu platform
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8 animate-fadeIn">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari obat, alat, atau penyakit tanaman..."
                className="w-full px-6 py-4 pl-14 text-gray-800 dark:text-white dark:bg-gray-800 dark:placeholder-gray-400 rounded-xl shadow-xl focus:ring-4 focus:ring-primary-300 focus:outline-none"
              />
              <Search className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                Cari
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 animate-fadeIn">
            <div className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="font-semibold">500+ Produk</h3>
              <p className="text-sm text-primary-100">Obat & alat pertanian</p>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-semibold">Terpercaya</h3>
              <p className="text-sm text-primary-100">Produk resmi & berlisensi</p>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-semibold">Terupdate</h3>
              <p className="text-sm text-primary-100">Info terbaru harian</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;