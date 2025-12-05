import React, { useState } from 'react';
import { Star, Package, Shield, Award, ChevronDown, ChevronUp, Wrench, CheckCircle } from 'lucide-react';
import FavoriteButton from '../common/FavoriteButton';
import ShareButton from '../common/ShareButton';
import { formatRupiah } from '../../utils/helpers';
import ImageModal from '../modal/ImageModal';

const AlatDetail = ({ alat }) => {
  const [showImageModal, setShowImageModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    deskripsi: true,
    spesifikasi: true,
    keunggulan: true,
    penggunaan: true,
    perawatan: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Image */}
        <div className="space-y-4">
          <div 
            className="relative aspect-square rounded-2xl overflow-hidden cursor-zoom-in group"
            onClick={() => setShowImageModal(true)}
          >
            <img
              src={alat.foto}
              alt={alat.nama}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white font-medium">
                Klik untuk perbesar
              </span>
            </div>
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-full shadow-lg">
                {alat.kategori}
              </span>
              {alat.featured && (
                <span className="flex items-center gap-1 px-3 py-1.5 bg-yellow-500 text-white text-sm font-medium rounded-full shadow-lg">
                  <Award className="w-4 h-4" />
                  Pilihan Terbaik
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <FavoriteButton item={alat} type="alat" />
              <ShareButton
                title={alat.nama}
                text={`Lihat ${alat.nama} di HarvestHub`}
                url={window.location.href}
              />
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/30 rounded-xl text-center">
              <Star className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
              <p className="text-xl font-bold text-primary-900 dark:text-primary-100">{alat.rating}</p>
              <p className="text-xs text-primary-700 dark:text-primary-300">Rating</p>
            </div>

            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-xl text-center">
              <Package className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <p className="text-xl font-bold text-green-900 dark:text-green-100">{alat.terjual}</p>
              <p className="text-xs text-green-700 dark:text-green-300">Terjual</p>
            </div>

            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl text-center">
              <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <p className="text-lg font-bold text-blue-900 dark:text-blue-100">{alat.garansi}</p>
              <p className="text-xs text-blue-700 dark:text-blue-300">Garansi</p>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-semibold rounded-lg">
                {alat.merek}
              </span>
              {alat.stok > 0 ? (
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium rounded-lg">
                  Tersedia
                </span>
              ) : (
                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm font-medium rounded-lg">
                  Stok Habis
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{alat.nama}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">{alat.kategori}</p>
          </div>

          {/* Price */}
          <div className="p-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl text-white shadow-lg">
            <p className="text-sm opacity-90 mb-1">Harga</p>
            <p className="text-4xl font-bold">{formatRupiah(alat.harga)}</p>
            {alat.stok > 0 && (
              <p className="text-sm opacity-90 mt-2">Stok tersedia: {alat.stok} unit</p>
            )}
          </div>

          {/* Garansi Info */}
          {alat.garansi && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
                <div>
                  <h4 className="font-semibold text-green-900 dark:text-green-100">Garansi Resmi</h4>
                  <p className="text-sm text-green-700 dark:text-green-300">{alat.garansi}</p>
                </div>
              </div>
            </div>
          )}

          {/* Spesifikasi Ringkas */}
          {alat.spesifikasi && (
            <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl space-y-3 border border-gray-100 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                Spesifikasi Utama
              </h4>
              {Object.entries(alat.spesifikasi).slice(0, 4).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detailed Information Sections */}
      <div className="mt-12 space-y-4">
        {/* Deskripsi */}
        <DetailSection
          title="Deskripsi Produk"
          icon={<Package className="w-5 h-5" />}
          expanded={expandedSections.deskripsi}
          onToggle={() => toggleSection('deskripsi')}
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{alat.deskripsi}</p>
        </DetailSection>

        {/* Spesifikasi Lengkap */}
        {alat.spesifikasi && (
          <DetailSection
            title="Spesifikasi Lengkap"
            icon={<Wrench className="w-5 h-5" />}
            expanded={expandedSections.spesifikasi}
            onToggle={() => toggleSection('spesifikasi')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(alat.spesifikasi).map(([key, value]) => (
                <div key={key} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">{value}</p>
                </div>
              ))}
            </div>
          </DetailSection>
        )}

        {/* Keunggulan */}
        {alat.keunggulan && alat.keunggulan.length > 0 && (
          <DetailSection
            title="Keunggulan Produk"
            icon={<Award className="w-5 h-5" />}
            expanded={expandedSections.keunggulan}
            onToggle={() => toggleSection('keunggulan')}
          >
            <ul className="space-y-3">
              {alat.keunggulan.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {/* Penggunaan */}
        <DetailSection
          title="Cara Penggunaan"
          icon={<Package className="w-5 h-5" />}
          expanded={expandedSections.penggunaan}
          onToggle={() => toggleSection('penggunaan')}
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{alat.penggunaan}</p>
        </DetailSection>

        {/* Perawatan */}
        <DetailSection
          title="Perawatan & Maintenance"
          icon={<Shield className="w-5 h-5" />}
          expanded={expandedSections.perawatan}
          onToggle={() => toggleSection('perawatan')}
          variant="info"
        >
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{alat.perawatan}</p>
          </div>
        </DetailSection>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        imageUrl={alat.foto}
        title={alat.nama}
      />
    </div>
  );
};

// Detail Section Component
const DetailSection = ({ title, icon, children, expanded, onToggle, variant = 'default' }) => {
  const bgColors = {
    default: 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750',
    info: 'bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20'
  };

  return (
    <div className={`rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors ${bgColors[variant]}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="text-primary-600 dark:text-primary-400">{icon}</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>
      {expanded && (
        <div className="px-5 pb-5 animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
};

export default AlatDetail;