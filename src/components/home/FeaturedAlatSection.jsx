import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';
import alatService from '../../services/alatService';
import LoadingIndicator from '../common/LoadingIndicator';
import FavoriteButton from '../common/FavoriteButton';
import { formatRupiah } from '../../utils/helpers';

const FeaturedAlatSection = () => {
  const [alat, setAlat] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedAlat = async () => {
      try {
        const data = await alatService.getFeatured(4);
        setAlat(data);
      } catch (error) {
        console.error('Error fetching featured alat:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedAlat();
  }, []);

  if (loading) {
    return <LoadingIndicator />;
  }

  return (
    <section className="py-12 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">Alat Pertanian Pilihan</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">Peralatan berkualitas untuk hasil maksimal</p>
          </div>
          <Link
            to="/alat"
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium group"
          >
            <span className="hidden sm:inline">Lihat Semua</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {alat.map((item) => (
            <Link
              key={item.id}
              to={`/alat/${item.id}`}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-xl aspect-square">
                <img
                  src={item.foto}
                  alt={item.nama}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                    {item.kategori}
                  </span>
                </div>
                {/* Favorite Button */}
                <div className="absolute top-3 right-3">
                  <FavoriteButton item={item} type="alat" />
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.merek}</span>
                </div>
                
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {item.nama}
                </h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{item.rating}</span>
                  </div>
                  <span className="text-gray-400 dark:text-gray-500">•</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.terjual} terjual</span>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-primary-600">
                    {formatRupiah(item.harga)}
                  </p>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    item.stok > 0 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {item.stok > 0 ? 'Tersedia' : 'Habis'}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAlatSection;