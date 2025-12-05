import React from 'react';
import PenyakitCard from './PenyakitCard';
import LoadingIndicator from '../common/LoadingIndicator';

const PenyakitGrid = ({ penyakit, loading, error, onEdit, onDelete }) => {
  if (loading) {
    return <LoadingIndicator text="Memuat data penyakit tanaman..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Gagal Memuat Data</h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!penyakit || penyakit.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Tidak Ada Data</h3>
        <p className="text-gray-600">Belum ada informasi penyakit tanaman yang tersedia</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {penyakit.map((item) => (
        <PenyakitCard key={item.id} penyakit={item} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default PenyakitGrid;