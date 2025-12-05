import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Award, Shield, Edit, Trash2 } from 'lucide-react';
import FavoriteButton from '../common/FavoriteButton';
import ShareButton from '../common/ShareButton';
import { formatRupiah } from '../../utils/helpers';

const AlatCard = ({ alat, onEdit, onDelete }) => {
  return (
    <Link
      to={`/alat/${alat.id}`}
      className="card group hover:shadow-xl transition-all duration-300 animate-fadeIn"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-xl aspect-square">
        <img
          src={alat.foto}
          alt={alat.nama}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full shadow-lg">
            {alat.kategori}
          </span>
          {alat.featured && (
            <span className="flex items-center gap-1 px-3 py-1 bg-yellow-500 text-white text-xs font-medium rounded-full shadow-lg">
              <Award className="w-3 h-3" />
              Pilihan
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <FavoriteButton item={alat} type="alat" />
          <ShareButton
            title={alat.nama}
            text={`Lihat ${alat.nama} di HarvestHub`}
            url={window.location.origin + `/alat/${alat.id}`}
          />
        </div>

        {/* Garansi Badge - Bottom */}
        {alat.garansi && (
          <div className="absolute bottom-3 left-3">
            <span className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full shadow-lg">
              <Shield className="w-3 h-3" />
              Garansi {alat.garansi}
            </span>
          </div>
        )}

        {/* Admin Actions */}
        {(onEdit || onDelete) && (
          <div className="absolute bottom-3 right-3 flex gap-2 z-10">
            {onEdit && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onEdit(alat);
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
                  onDelete(alat);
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
      <div className="p-4">
        {/* Merek */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-primary-600 bg-primary-50 dark:bg-primary-900/20 px-2 py-1 rounded">
            {alat.merek}
          </span>
          {alat.stok > 0 ? (
            <span className="text-xs font-medium text-green-600 dark:text-green-400">Tersedia</span>
          ) : (
            <span className="text-xs font-medium text-red-600 dark:text-red-400">Stok Habis</span>
          )}
        </div>

        {/* Nama */}
        <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors min-h-[3rem]">
          {alat.nama}
        </h3>

        {/* Rating & Terjual */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{alat.rating}</span>
          </div>
          <span className="text-gray-300 dark:text-gray-600">•</span>
          <span className="text-sm text-gray-600 dark:text-gray-300">{alat.terjual} terjual</span>
          {alat.review > 0 && (
            <>
              <span className="text-gray-300 dark:text-gray-600">•</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">{alat.review} ulasan</span>
            </>
          )}
        </div>

        {/* Deskripsi Singkat */}
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
          {alat.deskripsi}
        </p>

        {/* Spesifikasi Ringkas */}
        {alat.spesifikasi && (
          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            {alat.spesifikasi.kapasitas && (
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">Kapasitas:</span>
                <span className="font-medium text-gray-800 dark:text-gray-200">{alat.spesifikasi.kapasitas}</span>
              </div>
            )}
            {alat.spesifikasi.material && (
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">Material:</span>
                <span className="font-medium text-gray-800 dark:text-gray-200">{alat.spesifikasi.material}</span>
              </div>
            )}
            {alat.spesifikasi.berat && (
              <div className="flex justify-between text-xs">
                <span className="text-gray-600 dark:text-gray-400">Berat:</span>
                <span className="font-medium text-gray-800 dark:text-gray-200">{alat.spesifikasi.berat}</span>
              </div>
            )}
          </div>
        )}

        {/* Harga */}
        <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="text-2xl font-bold text-primary-600">
            {formatRupiah(alat.harga)}
          </p>
        </div>

        {/* Hover Effect - Detail Button */}
        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-full py-2 text-center bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-lg font-medium text-sm">
            Lihat Detail & Spesifikasi
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AlatCard;