import React from 'react';
import { Filter, X } from 'lucide-react';

const ObatFilter = ({ filters, onFilterChange, onReset }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const jenisOptions = [
    { value: '', label: 'Semua Jenis' },
    { value: 'Fungisida', label: 'Fungisida' },
    { value: 'Insektisida', label: 'Insektisida' },
    { value: 'Herbisida', label: 'Herbisida' },
    { value: 'Bakterisida', label: 'Bakterisida' },
    { value: 'Pupuk', label: 'Pupuk' },
    { value: 'ZPT', label: 'ZPT' }
  ];

  const sortOptions = [
    { value: '', label: 'Urutkan' },
    { value: 'price_asc', label: 'Harga Terendah' },
    { value: 'price_desc', label: 'Harga Tertinggi' },
    { value: 'rating', label: 'Rating Tertinggi' },
    { value: 'terjual', label: 'Terlaris' }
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
          <span className="font-medium">Filter & Urutkan</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className={`${isOpen ? 'block' : 'hidden'} lg:flex flex-wrap gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700`}>
        {/* Jenis Filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Jenis Obat
          </label>
          <select
            value={filters.jenis || ''}
            onChange={(e) => onFilterChange('jenis', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {jenisOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Urutkan
          </label>
          <select
            value={filters.sort || ''}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Harga Range */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Rentang Harga
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) => onFilterChange('minPrice', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500"
            />
            <span className="flex items-center text-gray-500 dark:text-gray-400">-</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) => onFilterChange('maxPrice', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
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
      {(filters.jenis || filters.sort || filters.minPrice || filters.maxPrice) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.jenis && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full text-sm">
              Jenis: {filters.jenis}
              <button
                onClick={() => onFilterChange('jenis', '')}
                className="hover:text-primary-900 dark:hover:text-primary-300"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.sort && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full text-sm">
              {sortOptions.find(o => o.value === filters.sort)?.label}
              <button
                onClick={() => onFilterChange('sort', '')}
                className="hover:text-primary-900 dark:hover:text-primary-300"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {(filters.minPrice || filters.maxPrice) && (
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full text-sm">
              Harga: {filters.minPrice || '0'} - {filters.maxPrice || '∞'}
              <button
                onClick={() => {
                  onFilterChange('minPrice', '');
                  onFilterChange('maxPrice', '');
                }}
                className="hover:text-primary-900 dark:hover:text-primary-300"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ObatFilter;