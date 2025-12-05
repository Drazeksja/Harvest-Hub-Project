import React, { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import { useAlat, useAlatMutations } from '../hooks/useAlat';
import { AlatGrid, AlatFilter } from '../components/alat';
import AlatForm from '../components/alat/AlatForm';
import ConfirmModal from '../components/modal/ConfirmModal';
import { debounce } from '../utils/helpers';
import Toast from '../components/common/Toast';

const AlatPage = () => {
  const [filters, setFilters] = useState({
    kategori: '',
    merek: '',
    sort: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    page: 1,
    limit: 12
  });

  const [searchQuery, setSearchQuery] = useState('');
  const { alat, loading, error, pagination, refresh } = useAlat(filters);
  const { createAlat, updateAlat, deleteAlat } = useAlatMutations();

  // State for Form & Modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const handleSearch = debounce((query) => {
    setFilters(prev => ({ ...prev, search: query, page: 1 }));
  }, 500);

  useEffect(() => {
    handleSearch(searchQuery);
  }, [searchQuery]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleReset = () => {
    setFilters({
      kategori: '',
      merek: '',
      sort: '',
      minPrice: '',
      maxPrice: '',
      search: '',
      page: 1,
      limit: 12
    });
    setSearchQuery('');
  };

  const handlePageChange = (page) => {
    setFilters(prev => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ ...toast, show: false }), 3000);
  };

  // CRUD Handlers
  const handleAdd = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleDelete = (item) => {
    setDeletingItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    let result;
    if (editingItem) {
      result = await updateAlat(editingItem.id, formData);
    } else {
      result = await createAlat(formData);
    }

    if (result.success) {
      showToast(editingItem ? 'Alat berhasil diperbarui' : 'Alat berhasil ditambahkan');
      setIsFormOpen(false);
      refresh();
    } else {
      showToast(result.error || 'Gagal menyimpan data', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (deletingItem) {
      const result = await deleteAlat(deletingItem.id);
      if (result.success) {
        showToast('Alat berhasil dihapus');
        setIsDeleteModalOpen(false);
        refresh();
      } else {
        showToast(result.error || 'Gagal menghapus data', 'error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Alat Pertanian</h1>
            <p className="text-gray-600 dark:text-gray-400">Peralatan berkebun dan pertanian berkualitas</p>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Tambah Alat
          </button>
        </div>

        <div className="mb-6">
          <div className="relative max-w-2xl">
            <input
              type="text"
              placeholder="Cari alat pertanian..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
          </div>
        </div>

        <AlatFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        {!loading && (
          <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Menampilkan {alat.length} dari {pagination.total} produk
          </div>
        )}

        <AlatGrid 
          alat={alat} 
          loading={loading} 
          error={error} 
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {!loading && pagination.totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <div className="flex gap-2">
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sebelumnya
              </button>
              
              {[...Array(pagination.totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => handlePageChange(index + 1)}
                  className={`px-4 py-2 rounded-lg ${
                    pagination.page === index + 1
                      ? 'bg-primary-600 text-white'
                      : 'border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Selanjutnya
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Form Modal */}
      <AlatForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingItem}
        title={editingItem ? 'Edit Alat' : 'Tambah Alat'}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Alat"
        message={`Apakah Anda yakin ingin menghapus "${deletingItem?.nama}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmText="Hapus"
        cancelText="Batal"
        type="danger"
      />

      {/* Toast */}
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
    </div>
  );
};

export default AlatPage;