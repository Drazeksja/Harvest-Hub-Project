import React, { useState, useEffect } from 'react';
import { Save, Link as LinkIcon, Image as ImageIcon, X } from 'lucide-react';
import FormModal from '../modal/FormModal';

const ObatForm = ({ isOpen, onClose, onSubmit, initialData = null, title = 'Tambah Obat' }) => {
  const [formData, setFormData] = useState({
    nama: '',
    jenis: 'Fungisida',
    kategori: 'Pestisida',
    harga: '',
    stok: '',
    satuan: 'kg',
    deskripsi: '',
    bahanAktif: '',
    foto: '',
    kegunaan: '',
    dosisAnjuran: '',
    caraPakai: '',
    targetHama: '',
    peringatan: '',
    rating: '',
    produsen: '',
    nomorRegistrasi: ''
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isValidImage, setIsValidImage] = useState(true);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        targetHama: Array.isArray(initialData.targetHama) ? initialData.targetHama.join('\n') : initialData.targetHama || ''
      });
      if (initialData.foto) {
        setImagePreview(initialData.foto);
      }
    } else {
      setFormData({
        nama: '',
        jenis: 'Fungisida',
        kategori: 'Pestisida',
        harga: '',
        stok: '',
        satuan: 'kg',
        deskripsi: '',
        bahanAktif: '',
        foto: '',
        kegunaan: '',
        dosisAnjuran: '',
        caraPakai: '',
        targetHama: '',
        peringatan: '',
        rating: '',
        produsen: '',
        nomorRegistrasi: ''
      });
      setImagePreview(null);
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Update preview immediately if foto field changes
    if (name === 'foto') {
      setImagePreview(value);
      setIsValidImage(true); // Reset validation status
    }
  };

  const handleImageError = () => {
    setIsValidImage(false);
  };

  const handleImageLoad = () => {
    setIsValidImage(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    onSubmit({
      ...formData,
      harga: Number(formData.harga),
      stok: Number(formData.stok),
      rating: Number(formData.rating) || 0,
      targetHama: formData.targetHama.split('\n').filter(item => item.trim() !== '')
    });
  };

  const jenisOptions = ['Fungisida', 'Insektisida', 'Herbisida', 'Bakterisida', 'Pupuk', 'ZPT'];

  return (
    <FormModal isOpen={isOpen} onClose={onClose} title={title} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nama */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nama Obat</label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="Contoh: Fungisida Antracol 70 WP"
            />
          </div>

          {/* Jenis */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Jenis</label>
            <select
              name="jenis"
              value={formData.jenis}
              onChange={handleChange}
              className="input-field"
            >
              {jenisOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Kategori */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Kategori</label>
            <input
              type="text"
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className="input-field"
              placeholder="Contoh: Pestisida"
            />
          </div>

          {/* Harga */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Harga (Rp)</label>
            <input
              type="number"
              name="harga"
              value={formData.harga}
              onChange={handleChange}
              required
              min="0"
              className="input-field"
            />
          </div>

          {/* Stok */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Stok</label>
            <input
              type="number"
              name="stok"
              value={formData.stok}
              onChange={handleChange}
              required
              min="0"
              className="input-field"
            />
          </div>

          {/* Satuan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Satuan</label>
            <input
              type="text"
              name="satuan"
              value={formData.satuan}
              onChange={handleChange}
              className="input-field"
              placeholder="kg, liter, botol"
            />
          </div>

          {/* Bahan Aktif */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bahan Aktif</label>
            <input
              type="text"
              name="bahanAktif"
              value={formData.bahanAktif}
              onChange={handleChange}
              className="input-field"
              placeholder="Contoh: Propineb 70%"
            />
          </div>

          {/* Produsen */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Produsen</label>
            <input
              type="text"
              name="produsen"
              value={formData.produsen}
              onChange={handleChange}
              className="input-field"
              placeholder="Contoh: PT Bayer Indonesia"
            />
          </div>

          {/* Nomor Registrasi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nomor Registrasi</label>
            <input
              type="text"
              name="nomorRegistrasi"
              value={formData.nomorRegistrasi}
              onChange={handleChange}
              className="input-field"
              placeholder="RI.01234567890"
            />
          </div>

          {/* Rating */}
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rating (0-5)</label>
             <input
               type="number"
               name="rating"
               value={formData.rating}
               onChange={handleChange}
               min="0"
               max="5"
               step="0.1"
               className="input-field"
               placeholder="4.5"
             />
           </div>

          {/* URL Foto */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">URL Foto Produk</label>
            <div className="flex gap-2 mb-2">
              <div className="relative flex-1">
                <input
                  type="url"
                  name="foto"
                  value={formData.foto}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="https://example.com/image.jpg"
                />
                <LinkIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
            
            {/* Image Preview */}
            {imagePreview && (
              <div className="mt-2 relative rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-50 dark:bg-gray-800">
                {isValidImage ? (
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-48 object-contain"
                    onError={handleImageError}
                    onLoad={handleImageLoad}
                  />
                ) : (
                  <div className="w-full h-48 flex flex-col items-center justify-center text-gray-400">
                    <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
                    <p className="text-sm">Gambar tidak dapat dimuat</p>
                    <p className="text-xs">Pastikan URL valid dan dapat diakses publik</p>
                  </div>
                )}
              </div>
            )}
            <p className="text-xs text-gray-500 mt-1">
              Tips: Copy link gambar dari Google Images atau Unsplash
            </p>
          </div>

          {/* Deskripsi */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Deskripsi</label>
            <textarea
              name="deskripsi"
              value={formData.deskripsi}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Deskripsi obat..."
            ></textarea>
          </div>

          {/* Kegunaan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Kegunaan</label>
            <textarea
              name="kegunaan"
              value={formData.kegunaan}
              onChange={handleChange}
              rows="2"
              className="input-field"
              placeholder="Kegunaan obat..."
            ></textarea>
          </div>

          {/* Dosis Anjuran */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Dosis Anjuran</label>
            <input
              type="text"
              name="dosisAnjuran"
              value={formData.dosisAnjuran}
              onChange={handleChange}
              className="input-field"
              placeholder="Contoh: 2-3 gram per liter air"
            />
          </div>

          {/* Cara Pakai */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cara Pakai</label>
            <textarea
              name="caraPakai"
              value={formData.caraPakai}
              onChange={handleChange}
              rows="2"
              className="input-field"
              placeholder="Cara penggunaan..."
            ></textarea>
          </div>

          {/* Target Hama */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Hama (Satu per baris)</label>
            <textarea
              name="targetHama"
              value={formData.targetHama}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Bercak daun&#10;Layu fusarium"
            ></textarea>
          </div>

          {/* Peringatan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Peringatan</label>
            <textarea
              name="peringatan"
              value={formData.peringatan}
              onChange={handleChange}
              rows="2"
              className="input-field"
              placeholder="Peringatan penggunaan..."
            ></textarea>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6 pt-4 border-t dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Simpan
          </button>
        </div>
      </form>
    </FormModal>
  );
};

export default ObatForm;
