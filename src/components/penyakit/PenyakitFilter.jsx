import React from 'react';
import { Filter, X } from 'lucide-react';

const PenyakitFilter = ({ filters, onFilterChange, onReset }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const kategoriOptions = [
    { value: '', label: 'Semua Kategori' },
    { value: 'Penyakit Jamur', label: 'Penyakit Jamur' },
    { value: 'Penyakit Virus', label: 'Penyakit Virus' },
    { value: 'Penyakit Bakteri', label: 'Penyakit Bakteri' },
    { value: 'Penyakit Nematoda', label: 'Penyakit Nematoda' }
  ];

  const tingkatKeparahanOptions = [
    { value: '', label: 'Semua Tingkat' },
    { value: 'Rendah', label: 'Rendah' },
    { value: 'Sedang', label: 'Sedang' },
    { value: 'Tinggi', label: 'Tinggi' },
    { value: 'Sangat Tinggi', label: 'Sangat Tinggi' }
  ];

  const tanamanOptions = [
    { value: '', label: 'Semua Tanaman' },
    { value: 'Padi', label: 'Padi' },
    { value: 'Jagung', label: 'Jagung' },
    { value: 'Cabai', label: 'Cabai' },
    { value: 'Tomat', label: 'Tomat' },
    { value: 'Kentang', label: 'Kentang' },
    { value: 'Bawang', label: 'Bawang' },
    { value: 'Kedelai', label: 'Kedelai' }
  ];

  const handleReset = () => {
    onReset();
    setIsOpen(false);
  };

  return (
    <div className="mb-6">
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
        >
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filter Penyakit</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className={`${isOpen ? 'block' : 'hidden'} lg:flex flex-wrap gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700`}>
        {/* Kategori Filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Kategori Penyakit
          </label>
          <select
            value={filters.kategori || ''}
            onChange={(e) => onFilterChange('kategori', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {kategoriOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tingkat Keparahan Filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tingkat Keparahan
          </label>
          <select
            value={filters.tingkatKeparahan || ''}
            onChange={(e) => onFilterChange('tingkatKeparahan', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {tingkatKeparahanOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tanaman Filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tanaman Rentan
          </label>
          <select
            value={filters.tanaman || ''}
            onChange={(e) => onFilterChange('tanaman', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {tanamanOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Active Filters */}
      {(filters.kategori || filters.tingkatKeparahan || filters.tanaman) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.kategori && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm">
              {filters.kategori}
              <button
                onClick={() => onFilterChange('kategori', '')}
                className="hover:text-purple-900 dark:hover:text-purple-300"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.tingkatKeparahan && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-sm">
              Keparahan: {filters.tingkatKeparahan}
              <button
                onClick={() => onFilterChange('tingkatKeparahan', '')}
                className="hover:text-red-900 dark:hover:text-red-300"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.tanaman && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm">
              Tanaman: {filters.tanaman}
              <button
                onClick={() => onFilterChange('tanaman', '')}
                className="hover:text-green-900 dark:hover:text-green-300"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Info Banner */}
      <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <div>
            <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">Tips Pencegahan</h4>
            <p className="text-sm text-blue-700 dark:text-blue-400">
              Kenali gejala sejak dini dan lakukan tindakan pencegahan untuk menghindari penyebaran penyakit pada tanaman Anda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PenyakitFilter;