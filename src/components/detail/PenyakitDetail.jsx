import React, { useState } from 'react';
import { AlertTriangle, Leaf, Shield, Bug, ChevronDown, ChevronUp, FileText, Sprout } from 'lucide-react';
import ShareButton from '../common/ShareButton';
import ImageModal from '../modal/ImageModal';

const PenyakitDetail = ({ penyakit }) => {
  const [showImageModal, setShowImageModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    deskripsi: true,
    gejala: true,
    penyebab: true,
    penularan: true,
    pengendalian: true,
    dampak: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const severityColors = {
    'Rendah': {
      bg: 'from-green-500 to-green-600',
      badge: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-700',
      icon: 'text-green-600 dark:text-green-400'
    },
    'Sedang': {
      bg: 'from-yellow-500 to-yellow-600',
      badge: 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-700',
      icon: 'text-yellow-600 dark:text-yellow-400'
    },
    'Tinggi': {
      bg: 'from-orange-500 to-orange-600',
      badge: 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-700',
      icon: 'text-orange-600 dark:text-orange-400'
    },
    'Sangat Tinggi': {
      bg: 'from-red-500 to-red-600',
      badge: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-700',
      icon: 'text-red-600 dark:text-red-400'
    }
  };

  const colors = severityColors[penyakit.tingkatKeparahan] || severityColors['Sedang'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className={`relative bg-gradient-to-br ${colors.bg} text-white rounded-2xl overflow-hidden mb-8`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Image */}
            <div 
              className="w-full md:w-1/3 cursor-zoom-in group"
              onClick={() => setShowImageModal(true)}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={penyakit.foto}
                  alt={penyakit.nama}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white font-medium">
                    Klik untuk perbesar
                  </span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-4 py-1.5 border ${colors.badge} text-sm font-medium rounded-full backdrop-blur-sm`}>
                  {penyakit.kategori}
                </span>
                <div className="absolute top-4 right-4">
                  <ShareButton
                    title={penyakit.nama}
                    text={`Pelajari tentang ${penyakit.nama} di HarvestHub`}
                    url={window.location.href}
                  />
                </div>
              </div>

              <h1 className="text-4xl font-bold mb-2">{penyakit.nama}</h1>
              <p className="text-xl opacity-90 italic mb-6">{penyakit.namaIlmiah}</p>

              <div className="flex items-center gap-2 mb-6">
                <AlertTriangle className={`w-6 h-6 ${colors.icon}`} />
                <span className="text-lg font-semibold">
                  Tingkat Keparahan: {penyakit.tingkatKeparahan}
                </span>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="w-5 h-5" />
                    <span className="text-sm opacity-90">Tanaman Rentan</span>
                  </div>
                  <p className="text-2xl font-bold">{penyakit.tanaman?.length || 0}</p>
                </div>

                <div className="bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm opacity-90">Metode Pengendalian</span>
                  </div>
                  <p className="text-2xl font-bold">
                    {(penyakit.pengendalian?.pencegahan?.length || 0) + 
                     (penyakit.pengendalian?.pengendalianKimiawi?.length || 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tanaman Rentan */}
      {penyakit.tanaman && penyakit.tanaman.length > 0 && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sprout className="w-5 h-5 text-green-600 dark:text-green-400" />
            <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">Tanaman yang Rentan Terserang</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {penyakit.tanaman.map((tanaman, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-200 rounded-lg text-sm font-medium border border-green-300 dark:border-green-700"
              >
                {tanaman}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Information Sections */}
      <div className="space-y-4">
        {/* Deskripsi */}
        <DetailSection
          title="Deskripsi Penyakit"
          icon={<FileText className="w-5 h-5" />}
          expanded={expandedSections.deskripsi}
          onToggle={() => toggleSection('deskripsi')}
        >
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{penyakit.deskripsi}</p>
        </DetailSection>

        {/* Gejala */}
        {penyakit.gejala && penyakit.gejala.length > 0 && (
          <DetailSection
            title="Gejala Serangan"
            icon={<Bug className="w-5 h-5" />}
            expanded={expandedSections.gejala}
            onToggle={() => toggleSection('gejala')}
            variant="warning"
          >
            <ul className="space-y-3">
              {penyakit.gejala.map((gejala, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">{gejala}</span>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {/* Penyebab */}
        {penyakit.penyebab && penyakit.penyebab.length > 0 && (
          <DetailSection
            title="Penyebab Penyakit"
            icon={<AlertTriangle className="w-5 h-5" />}
            expanded={expandedSections.penyebab}
            onToggle={() => toggleSection('penyebab')}
          >
            <ul className="space-y-3">
              {penyakit.penyebab.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">•</span>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {/* Penularan */}
        <DetailSection
          title="Cara Penularan"
          icon={<Bug className="w-5 h-5" />}
          expanded={expandedSections.penularan}
          onToggle={() => toggleSection('penularan')}
          variant="info"
        >
          <div className="flex items-start gap-3">
            <Bug className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{penyakit.penularan}</p>
          </div>
        </DetailSection>

        {/* Pengendalian */}
        {penyakit.pengendalian && (
          <DetailSection
            title="Metode Pengendalian"
            icon={<Shield className="w-5 h-5" />}
            expanded={expandedSections.pengendalian}
            onToggle={() => toggleSection('pengendalian')}
            variant="success"
          >
            <div className="space-y-6">
              {/* Pencegahan */}
              {penyakit.pengendalian.pencegahan && penyakit.pengendalian.pencegahan.length > 0 && (
                <div>
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
                    Pencegahan
                  </h4>
                  <ul className="space-y-2">
                    {penyakit.pengendalian.pencegahan.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pengendalian Kimiawi */}
              {penyakit.pengendalian.pengendalianKimiawi && penyakit.pengendalian.pengendalianKimiawi.length > 0 && (
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-3 flex items-center gap-2">
                    <Sprout className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    Pengendalian Kimiawi
                  </h4>
                  <ul className="space-y-2">
                    {penyakit.pengendalian.pengendalianKimiawi.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pengendalian Organik */}
              {penyakit.pengendalian.pengendalianOrganik && penyakit.pengendalian.pengendalianOrganik.length > 0 && (
                <div>
                  <h4 className="font-semibold text-emerald-900 dark:text-emerald-100 mb-3 flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    Pengendalian Organik
                  </h4>
                  <ul className="space-y-2">
                    {penyakit.pengendalian.pengendalianOrganik.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                        <span className="text-emerald-600 dark:text-emerald-400 mt-1">🌿</span>
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </DetailSection>
        )}

        {/* Dampak Ekonomi */}
        {penyakit.dampakEkonomi && (
          <DetailSection
            title="Dampak Ekonomi"
            icon={<AlertTriangle className="w-5 h-5" />}
            expanded={expandedSections.dampak}
            onToggle={() => toggleSection('dampak')}
            variant="warning"
          >
            <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
              <div>
                <h5 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Kerugian Potensial</h5>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{penyakit.dampakEkonomi}</p>
              </div>
            </div>
          </DetailSection>
        )}

        {/* Referensi */}
        {penyakit.referensi && (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold">Referensi:</span> {penyakit.referensi}
            </p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        imageUrl={penyakit.foto}
        title={penyakit.nama}
      />
    </div>
  );
};

// Detail Section Component
const DetailSection = ({ title, icon, children, expanded, onToggle, variant = 'default' }) => {
  const bgColors = {
    default: 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750',
    warning: 'bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20',
    info: 'bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20',
    success: 'bg-green-50 dark:bg-green-900/10 hover:bg-green-100 dark:hover:bg-green-900/20'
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

export default PenyakitDetail;