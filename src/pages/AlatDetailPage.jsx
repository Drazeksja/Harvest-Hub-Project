import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAlatById } from '../hooks/useAlat';
import { AlatDetail } from '../components/detail';
import LoadingIndicator from '../components/common/LoadingIndicator';

const AlatDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { alat, loading, error } = useAlatById(id);

  if (loading) {
    return <LoadingIndicator text="Memuat detail alat..." />;
  }

  if (error || !alat) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Data Tidak Ditemukan</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error || 'Alat yang Anda cari tidak tersedia'}</p>
          <button
            onClick={() => navigate('/alat')}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Kembali ke Daftar Alat
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 sticky top-16 md:top-0 z-30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/alat')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Kembali ke Daftar Alat</span>
          </button>
        </div>
      </div>

      <AlatDetail alat={alat} />
    </div>
  );
};

export default AlatDetailPage;