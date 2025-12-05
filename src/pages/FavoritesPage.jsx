import React, { useState } from 'react';
import { Heart, Loader } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { useToast } from '../contexts/ToastContext';
import { ObatCard } from '../components/obat';
import { AlatCard } from '../components/alat';
import { PenyakitCard } from '../components/penyakit';

const FavoritesPage = () => {
  const { favorites, getFavoritesByType, loading } = useFavorites();
  const { success, error } = useToast();
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'Semua', count: favorites.length },
    { id: 'obat', label: 'Obat', count: getFavoritesByType('obat').length },
    { id: 'alat', label: 'Alat', count: getFavoritesByType('alat').length },
    { id: 'penyakit', label: 'Penyakit', count: getFavoritesByType('penyakit').length }
  ];

  const getFilteredFavorites = () => {
    if (activeTab === 'all') return favorites;
    return getFavoritesByType(activeTab);
  };

  const filteredFavorites = getFilteredFavorites();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-red-600 dark:text-red-400 fill-current" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Favorit Saya</h1>
                <p className="text-gray-600 dark:text-gray-300">Koleksi produk dan informasi yang Anda simpan</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {tab.label}
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-16">
            <Loader className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Memuat favorit...</p>
          </div>
        ) : (
          <>
            {/* Content */}
            {filteredFavorites.length === 0 ? (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                  <Heart className="w-10 h-10 text-gray-400 dark:text-gray-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                  Belum Ada Favorit
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {activeTab === 'all' 
                    ? 'Mulai simpan produk dan informasi favorit Anda'
                    : `Belum ada ${activeTab} yang disimpan`}
                </p>
              </div>
            ) : (
              <>
                {/* Obat Grid */}
                {(activeTab === 'all' || activeTab === 'obat') && getFavoritesByType('obat').length > 0 && (
                  <div className="mb-8 animate-fadeIn">
                    {activeTab === 'all' && (
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Obat Pertanian</h2>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {getFavoritesByType('obat').map((item) => (
                        <ObatCard key={item.id} obat={item} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Alat Grid */}
                {(activeTab === 'all' || activeTab === 'alat') && getFavoritesByType('alat').length > 0 && (
                  <div className="mb-8 animate-fadeIn">
                    {activeTab === 'all' && (
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Alat Pertanian</h2>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {getFavoritesByType('alat').map((item) => (
                        <AlatCard key={item.id} alat={item} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Penyakit Grid */}
                {(activeTab === 'all' || activeTab === 'penyakit') && getFavoritesByType('penyakit').length > 0 && (
                  <div className="mb-8 animate-fadeIn">
                    {activeTab === 'all' && (
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Penyakit Tanaman</h2>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {getFavoritesByType('penyakit').map((item) => (
                        <PenyakitCard key={item.id} penyakit={item} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;