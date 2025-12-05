import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, AlertTriangle } from 'lucide-react';
import penyakitService from '../../services/penyakitService';
import LoadingIndicator from '../common/LoadingIndicator';

const FeaturedPenyakitSection = () => {
  const [penyakit, setPenyakit] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedPenyakit = async () => {
      try {
        const data = await penyakitService.getFeatured(3);
        setPenyakit(data);
      } catch (error) {
        console.error('Error fetching featured penyakit:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPenyakit();
  }, []);

  if (loading) {
    return <LoadingIndicator />;
  }

  const severityColors = {
    'Rendah': 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800',
    'Sedang': 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800',
    'Tinggi': 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800',
    'Sangat Tinggi': 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800'
  };

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">Penyakit Tanaman</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">Kenali dan cegah penyakit pada tanaman Anda</p>
          </div>
          <Link
            to="/penyakit"
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium group"
          >
            <span className="hidden sm:inline">Lihat Semua</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {penyakit.map((item) => (
            <Link
              key={item.id}
              to={`/penyakit/${item.id}`}
              className="card group hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-xl h-48">
                <img
                  src={item.foto}
                  alt={item.nama}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Severity Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`flex items-center gap-1 px-3 py-1 border text-xs font-medium rounded-full backdrop-blur-sm ${severityColors[item.tingkatKeparahan]}`}>
                    <AlertTriangle className="w-3 h-3" />
                    {item.tingkatKeparahan}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 text-xs font-medium rounded">
                    {item.kategori}
                  </span>
                </div>
                
                <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-1 group-hover:text-primary-600 transition-colors">
                  {item.nama}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 italic mb-3">{item.namaIlmiah}</p>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-4">
                  {item.deskripsi}
                </p>

                <div className="flex items-center justify-between pt-3 border-t dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {item.tanaman?.length || 0} tanaman rentan
                  </span>
                  <span className="text-primary-600 font-medium text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Lihat Detail
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPenyakitSection;