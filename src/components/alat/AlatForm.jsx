import React, { useState, useEffect } from 'react';
import { Save, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import FormModal from '../modal/FormModal';

const AlatForm = ({ isOpen, onClose, onSubmit, initialData = null, title = 'Tambah Alat' }) => {
  const [formData, setFormData] = useState({
    nama: '',
    kategori: 'Alat Semprot',
    merek: '',
    harga: '',
    stok: '',
    deskripsi: '',
    foto: '',
    spesifikasi: {
      kapasitas: '',
      material: '',
      berat: '',
      tekanan: '',
      nozzle: '',
      selang: '',
      panjang: '',
      lebarMata: '',
      finishing: ''
    },
    keunggulan: '',
    penggunaan: '',
    perawatan: '',
    garansi: '',
    rating: ''
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isValidImage, setIsValidImage] = useState(true);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        spesifikasi: {
          kapasitas: initialData.spesifikasi?.kapasitas || '',
          material: initialData.spesifikasi?.material || '',
          berat: initialData.spesifikasi?.berat || '',
          tekanan: initialData.spesifikasi?.tekanan || '',
          nozzle: initialData.spesifikasi?.nozzle || '',
          selang: initialData.spesifikasi?.selang || '',
          panjang: initialData.spesifikasi?.panjang || '',
          lebarMata: initialData.spesifikasi?.lebarMata || '',
          finishing: initialData.spesifikasi?.finishing || ''
        },
        keunggulan: Array.isArray(initialData.keunggulan) ? initialData.keunggulan.join('\n') : initialData.keunggulan || ''
      });
      if (initialData.foto) {
        setImagePreview(initialData.foto);
      }
    } else {
      setFormData({
        nama: '',
        kategori: 'Alat Semprot',
        merek: '',
        harga: '',
        stok: '',
        deskripsi: '',
        foto: '',
        spesifikasi: {
          kapasitas: '',
          material: '',
          berat: '',
          tekanan: '',
          nozzle: '',
          selang: '',
          panjang: '',
          lebarMata: '',
          finishing: ''
        },
        keunggulan: '',
        penggunaan: '',
        perawatan: '',
        garansi: '',
        rating: ''
      });
      setImagePreview(null);
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('spec_')) {
      const specField = name.replace('spec_', '');
      setFormData(prev => ({
        ...prev,
        spesifikasi: {
          ...prev.spesifikasi,
          [specField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    if (name === 'foto') {
      setImagePreview(value);
      setIsValidImage(true);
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
      keunggulan: formData.keunggulan.split('\n').filter(item => item.trim() !== '')
    });
  };

  const kategoriOptions = [
    'Alat Semprot',
    'Alat Pengolah Tanah',
    'Mesin Pertanian',
    'Sistem Irigasi',
    'Alat Pemeliharaan',
    'Infrastruktur'
  ];

  return (
    <FormModal isOpen={isOpen} onClose={onClose} title={title} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nama */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nama Alat</label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="Contoh: Sprayer Manual 16 Liter"
            />
          </div>

          {/* Kategori */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Kategori</label>
            <select
              name="kategori"
              value={formData.kategori}
              onChange={handleChange}
              className="input-field"
            >
              {kategoriOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Merek */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Merek</label>
            <input
              type="text"
              name="merek"
              value={formData.merek}
              onChange={handleChange}
              className="input-field"
              placeholder="Contoh: Tasco"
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

          {/* Garansi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Garansi</label>
            <input
              type="text"
              name="garansi"
              value={formData.garansi}
              onChange={handleChange}
              className="input-field"
              placeholder="Contoh: 6 bulan"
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

          {/* Spesifikasi */}
          <div className="col-span-2 border-t dark:border-gray-700 pt-4 mt-2">
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">Spesifikasi</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Kapasitas</label>
                <input
                  type="text"
                  name="spec_kapasitas"
                  value={formData.spesifikasi.kapasitas}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="16 Liter"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Material</label>
                <input
                  type="text"
                  name="spec_material"
                  value={formData.spesifikasi.material}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="Plastik HDPE"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Berat</label>
                <input
                  type="text"
                  name="spec_berat"
                  value={formData.spesifikasi.berat}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="2.5 kg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Tekanan</label>
                <input
                  type="text"
                  name="spec_tekanan"
                  value={formData.spesifikasi.tekanan}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="Max 4 bar"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Nozzle</label>
                <input
                  type="text"
                  name="spec_nozzle"
                  value={formData.spesifikasi.nozzle}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="Adjustable"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Selang</label>
                <input
                  type="text"
                  name="spec_selang"
                  value={formData.spesifikasi.selang}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="1.5 meter"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Panjang</label>
                <input
                  type="text"
                  name="spec_panjang"
                  value={formData.spesifikasi.panjang}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="85 cm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Lebar Mata</label>
                <input
                  type="text"
                  name="spec_lebarMata"
                  value={formData.spesifikasi.lebarMata}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="15 cm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Finishing</label>
                <input
                  type="text"
                  name="spec_finishing"
                  value={formData.spesifikasi.finishing}
                  onChange={handleChange}
                  className="input-field text-sm"
                  placeholder="Anti karat"
                />
              </div>
            </div>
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
              placeholder="Deskripsi alat..."
            ></textarea>
          </div>

          {/* Keunggulan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Keunggulan (Satu per baris)</label>
            <textarea
              name="keunggulan"
              value={formData.keunggulan}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Pompa tahan lama&#10;Tank transparan"
            ></textarea>
          </div>

          {/* Penggunaan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Penggunaan</label>
            <textarea
              name="penggunaan"
              value={formData.penggunaan}
              onChange={handleChange}
              rows="2"
              className="input-field"
              placeholder="Cara penggunaan..."
            ></textarea>
          </div>

          {/* Perawatan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Perawatan</label>
            <textarea
              name="perawatan"
              value={formData.perawatan}
              onChange={handleChange}
              rows="2"
              className="input-field"
              placeholder="Cara perawatan..."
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

export default AlatForm;
