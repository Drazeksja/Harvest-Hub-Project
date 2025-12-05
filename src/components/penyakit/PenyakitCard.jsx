import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Leaf, Shield, ChevronRight, Edit, Trash2 } from 'lucide-react';
import ShareButton from '../common/ShareButton';

const PenyakitCard = ({ penyakit, onEdit, onDelete }) => {
  const severityColors = {
    'Rendah': {
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-700 dark:text-green-400',
      border: 'border-green-200 dark:border-green-800',
      icon: 'text-green-600 dark:text-green-400'
    },
    'Sedang': {
      bg: 'bg-yellow-100 dark:bg-yellow-900/30',
      text: 'text-yellow-700 dark:text-yellow-400',
      border: 'border-yellow-200 dark:border-yellow-800',
      icon: 'text-yellow-600 dark:text-yellow-400'
    },
    'Tinggi': {
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      text: 'text-orange-700 dark:text-orange-400',
      border: 'border-orange-200 dark:border-orange-800',
      icon: 'text-orange-600 dark:text-orange-400'
    },
    'Sangat Tinggi': {
      bg: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-700 dark:text-red-400',
      border: 'border-red-200 dark:border-red-800',
      icon: 'text-red-600 dark:text-red-400'
    }
  };

  const categoryColors = {
    'Penyakit Jamur': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    'Penyakit Virus': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    'Penyakit Bakteri': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'Penyakit Nematoda': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400'
  };

  const colors = severityColors[penyakit.tingkatKeparahan] || severityColors['Sedang'];

  return (
    <Link
      to={`/penyakit/${penyakit.id}`}
      className="card group hover:shadow-xl transition-all duration-300 animate-fadeIn"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-xl h-48">
        <img
          src={penyakit.foto}
          alt={penyakit.nama}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
        
        {/* Severity Badge */}
        <div className="absolute top-3 right-3">
          <span className={`flex items-center gap-1 px-3 py-1.5 border ${colors.bg} ${colors.text} ${colors.border} text-xs font-medium rounded-full backdrop-blur-sm shadow-lg`}>
            <AlertTriangle className={`w-3.5 h-3.5 ${colors.icon}`} />
            {penyakit.tingkatKeparahan}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 ${categoryColors[penyakit.kategori] || 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'} text-xs font-medium rounded-full shadow-lg backdrop-blur-sm`}>
            {penyakit.kategori}
          </span>
        </div>

        {/* Share Button */}
        <div className="absolute bottom-3 right-3">
          <ShareButton
            title={penyakit.nama}
            text={`Pelajari tentang ${penyakit.nama} di HarvestHub`}
            url={window.location.origin + `/penyakit/${penyakit.id}`}
          />
        </div>

        {/* Admin Actions */}
        {(onEdit || onDelete) && (
          <div className="absolute bottom-3 left-3 flex gap-2 z-10">
            {onEdit && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onEdit(penyakit);
                }}
                className="p-2 bg-white/90 dark:bg-gray-800/90 text-blue-600 dark:text-blue-400 rounded-full shadow-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
                title="Edit"
              >
                <Edit className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onDelete(penyakit);
                }}
                className="p-2 bg-white/90 dark:bg-gray-800/90 text-red-600 dark:text-red-400 rounded-full shadow-lg hover:bg-red-50 dark:hover:bg-gray-700 transition-colors"
                title="Hapus"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Nama & Nama Ilmiah */}
        <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1 group-hover:text-primary-600 transition-colors">
          {penyakit.nama}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-3">{penyakit.namaIlmiah}</p>
        
        {/* Deskripsi */}
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 leading-relaxed">
          {penyakit.deskripsi}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Tanaman Rentan */}
          <div className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Leaf className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5">Tanaman Rentan</p>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                {penyakit.tanaman?.length || 0} jenis
              </p>
            </div>
          </div>

          {/* Pengendalian */}
          <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5">Pengendalian</p>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                {(penyakit.pengendalian?.pencegahan?.length || 0) + 
                 (penyakit.pengendalian?.pengendalianKimiawi?.length || 0)} cara
              </p>
            </div>
          </div>
        </div>

        {/* Gejala Preview */}
        {penyakit.gejala && penyakit.gejala.length > 0 && (
          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">Gejala Utama:</p>
            <ul className="space-y-1">
              {penyakit.gejala.slice(0, 2).map((gejala, index) => (
                <li key={index} className="text-xs text-gray-700 dark:text-gray-300 flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  <span className="line-clamp-1">{gejala}</span>
                </li>
              ))}
            </ul>
            {penyakit.gejala.length > 2 && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                +{penyakit.gejala.length - 2} gejala lainnya
              </p>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex flex-wrap gap-1">
            {penyakit.tanaman?.slice(0, 3).map((tanaman, index) => (
              <span key={index} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                {tanaman}
              </span>
            ))}
            {penyakit.tanaman?.length > 3 && (
              <span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
                +{penyakit.tanaman.length - 3}
              </span>
            )}
          </div>
          
          <span className="text-primary-600 font-medium text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            Detail
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PenyakitCard;