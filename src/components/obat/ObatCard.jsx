import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Package, Edit, Trash2 } from 'lucide-react';
import FavoriteButton from '../common/FavoriteButton';
import ShareButton from '../common/ShareButton';
import { formatRupiah } from '../../utils/helpers';

const ObatCard = ({ obat, onEdit, onDelete }) => {
  return (
    <Link
      to={`/obat/${obat.id}`}
      className="card group hover:shadow-xl transition-all duration-300 animate-fadeIn"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-xl aspect-square">
        <img
          src={obat.foto}
          alt={obat.nama}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full shadow-lg">
            {obat.jenis}
          </span>
          {obat.featured && (
            <span className="px-3 py-1 bg-yellow-500 text-white text-xs font-medium rounded-full shadow-lg">
              Populer
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <FavoriteButton item={obat} type="obat" />
          <ShareButton
            title={obat.nama}
            text={`Lihat ${obat.nama} di HarvestHub`}
            url={window.location.origin + `/obat/${obat.id}`}
          />
        </div>

        {/* Stok Badge - Bottom */}
        <div className="absolute bottom-3 left-3">
          {obat.stok > 0 ? (
            <span className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full shadow-lg">
              <Package className="w-3 h-3" />
              Stok {obat.stok}
            </span>
          ) : (
            <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full shadow-lg">
              Habis
            </span>
          )}
        </div>

        {/* Admin Actions */}
        {(onEdit || onDelete) && (
          <div className="absolute bottom-3 right-3 flex gap-2 z-10">
            {onEdit && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onEdit(obat);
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
                  onDelete(obat);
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
        {/* Kategori */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {obat.kategori}
          </span>
          {obat.bahanAktif && (
            <span className="text-xs text-gray-400 dark:text-gray-500">• {obat.bahanAktif}</span>
          )}
        </div>

        {/* Nama */}
        <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors min-h-[3rem]">
          {obat.nama}
        </h3>

        {/* Rating & Terjual */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{obat.rating}</span>
          </div>
          <span className="text-gray-300 dark:text-gray-600">•</span>
          <span className="text-sm text-gray-600 dark:text-gray-300">{obat.terjual} terjual</span>
          {obat.review > 0 && (
            <>
              <span className="text-gray-300 dark:text-gray-600">•</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">{obat.review} ulasan</span>
            </>
          )}
        </div>

        {/* Deskripsi Singkat */}
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4">
          {obat.deskripsi}
        </p>

        {/* Harga & Info */}
        <div className="flex items-end justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <div>
            <p className="text-xl font-bold text-primary-600">
              {formatRupiah(obat.harga)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">per {obat.satuan}</p>
          </div>
          {obat.berat && (
            <div className="text-right">
              <p className="text-xs text-gray-500 dark:text-gray-400">Berat</p>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{obat.berat} kg</p>
            </div>
          )}
        </div>

        {/* Hover Effect - Detail Button */}
        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-full py-2 text-center bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-lg font-medium text-sm">
            Lihat Detail
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ObatCard;