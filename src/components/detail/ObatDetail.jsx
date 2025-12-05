import React, { useState } from 'react';
import { Star, Package, Calendar, Shield, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import FavoriteButton from '../common/FavoriteButton';
import ShareButton from '../common/ShareButton';
import { formatRupiah, formatDate } from '../../utils/helpers';
import ImageModal from '../modal/ImageModal';

const ObatDetail = ({ obat }) => {
  const [showImageModal, setShowImageModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    deskripsi: true,
    kegunaan: true,
    dosis: true,
    caraPakai: true,
    targetHama: true,
    tanaman: true,
    peringatan: true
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
              src={obat.foto}
              alt={obat.nama}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white font-medium">
                Klik untuk perbesar
              </span>
            </div>
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 py-1.5 bg-primary-600 text-white text-sm font-medium rounded-full shadow-lg">
                {obat.jenis}
              </span>
              {obat.featured && (
                <span className="px-3 py-1.5 bg-yellow-500 text-white text-sm font-medium rounded-full shadow-lg">
                  Populer
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <FavoriteButton item={obat} type="obat" />
              <ShareButton
                title={obat.nama}
                text={`Lihat ${obat.nama} di HarvestHub`}
                url={window.location.href}
              />
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/30 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-medium text-primary-800 dark:text-primary-200">Rating</span>
              </div>
              <p className="text-2xl font-bold text-primary-900 dark:text-primary-100">{obat.rating}</p>
              <p className="text-xs text-primary-700 dark:text-primary-300">{obat.review} ulasan</p>
            </div>

            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-sm font-medium text-green-800 dark:text-green-200">Terjual</span>
              </div>
              <p className="text-2xl font-bold text-green-900 dark:text-green-100">{obat.terjual}</p>
              <p className="text-xs text-green-700 dark:text-green-300">produk</p>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg">
                {obat.kategori}
              </span>
              {obat.stok > 0 ? (
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium rounded-lg">
                  Stok Tersedia
                </span>
              ) : (
                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm font-medium rounded-lg">
                  Stok Habis
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{obat.nama}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">{obat.bahanAktif}</p>
          </div>

          {/* Price */}
          <div className="p-6 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl text-white shadow-lg">
            <p className="text-sm opacity-90 mb-1">Harga</p>
            <div className="flex items-baseline gap-3">
              <p className="text-4xl font-bold">{formatRupiah(obat.harga)}</p>
              <p className="text-lg opacity-90">/ {obat.satuan}</p>
            </div>
            {obat.stok > 0 && (
              <p className="text-sm opacity-90 mt-2">Stok tersedia: {obat.stok} {obat.satuan}</p>
            )}
          </div>

          {/* Produsen Info */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl space-y-3 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Produsen</span>
              <span className="font-semibold text-gray-900 dark:text-white">{obat.produsen}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">No. Registrasi</span>
              <span className="font-mono text-sm text-gray-900 dark:text-white">{obat.nomorRegistrasi}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Berat</span>
              <span className="font-semibold text-gray-900 dark:text-white">{obat.berat} kg</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Kadaluarsa</span>
              <span className="font-semibold text-gray-900 dark:text-white">{formatDate(obat.masaKadaluarsa)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information Sections */}
      <div className="mt-12 space-y-4">
        {/* Deskripsi */}
        <DetailSection
          title="Deskripsi Produk"
          icon={<AlertCircle className="w-5 h-5" />}
          expanded={expandedSections.deskripsi}
          onToggle={() => toggleSection('deskripsi')}
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{obat.deskripsi}</p>
        </DetailSection>

        {/* Kegunaan */}
        <DetailSection
          title="Kegunaan"
          icon={<Package className="w-5 h-5" />}
          expanded={expandedSections.kegunaan}
          onToggle={() => toggleSection('kegunaan')}
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{obat.kegunaan}</p>
        </DetailSection>

        {/* Dosis & Cara Pakai */}
        <DetailSection
          title="Dosis & Cara Pakai"
          icon={<Calendar className="w-5 h-5" />}
          expanded={expandedSections.dosis}
          onToggle={() => toggleSection('dosis')}
        >
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Dosis Anjuran</h4>
              <p className="text-gray-700 dark:text-gray-300 bg-primary-50 dark:bg-primary-900/20 p-3 rounded-lg border border-primary-100 dark:border-primary-800">{obat.dosisAnjuran}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Cara Penggunaan</h4>
              <p className="text-gray-700 dark:text-gray-300">{obat.caraPakai}</p>
            </div>
          </div>
        </DetailSection>

        {/* Target Hama */}
        {obat.targetHama && obat.targetHama.length > 0 && (
          <DetailSection
            title="Target Hama & Penyakit"
            icon={<Shield className="w-5 h-5" />}
            expanded={expandedSections.targetHama}
            onToggle={() => toggleSection('targetHama')}
          >
            <div className="flex flex-wrap gap-2">
              {obat.targetHama.map((hama, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm font-medium border border-red-200 dark:border-red-800"
                >
                  {hama}
                </span>
              ))}
            </div>
          </DetailSection>
        )}

        {/* Tanaman */}
        {obat.tanaman && obat.tanaman.length > 0 && (
          <DetailSection
            title="Tanaman yang Cocok"
            icon={<Package className="w-5 h-5" />}
            expanded={expandedSections.tanaman}
            onToggle={() => toggleSection('tanaman')}
          >
            <div className="flex flex-wrap gap-2">
              {obat.tanaman.map((tanaman, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium border border-green-200 dark:border-green-800"
                >
                  {tanaman}
                </span>
              ))}
            </div>
          </DetailSection>
        )}

        {/* Peringatan */}
        <DetailSection
          title="Peringatan & Perhatian"
          icon={<AlertCircle className="w-5 h-5" />}
          expanded={expandedSections.peringatan}
          onToggle={() => toggleSection('peringatan')}
          variant="warning"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{obat.peringatan}</p>
          </div>
        </DetailSection>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        imageUrl={obat.foto}
        title={obat.nama}
      />
    </div>
  );
};

// Detail Section Component
const DetailSection = ({ title, icon, children, expanded, onToggle, variant = 'default' }) => {
  const bgColors = {
    default: 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750',
    warning: 'bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20'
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

export default ObatDetail;