import React, { useState, useEffect } from 'react';
import { Save, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import FormModal from '../modal/FormModal';

const PenyakitForm = ({ isOpen, onClose, onSubmit, initialData = null, title = 'Tambah Penyakit' }) => {
  const [formData, setFormData] = useState({
    nama: '',
    namaIlmiah: '',
    kategori: 'Penyakit Jamur',
    tingkatKeparahan: 'Sedang',
    deskripsi: '',
    foto: '',
    gejala: '',
    tanaman: '',
    penyebab: '',
    penularan: '',
    pencegahan: '',
    pengendalianKimiawi: '',
    pengendalianOrganik: ''
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isValidImage, setIsValidImage] = useState(true);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        gejala: Array.isArray(initialData.gejala) ? initialData.gejala.join('\n') : initialData.gejala || '',
        tanaman: Array.isArray(initialData.tanaman) ? initialData.tanaman.join('\n') : initialData.tanaman || '',
        penyebab: Array.isArray(initialData.penyebab) ? initialData.penyebab.join('\n') : initialData.penyebab || '',
        pencegahan: initialData.pengendalian?.pencegahan ? initialData.pengendalian.pencegahan.join('\n') : '',
        pengendalianKimiawi: initialData.pengendalian?.pengendalianKimiawi ? initialData.pengendalian.pengendalianKimiawi.join('\n') : '',
        pengendalianOrganik: initialData.pengendalian?.pengendalianOrganik ? initialData.pengendalian.pengendalianOrganik.join('\n') : ''
      });
      if (initialData.foto) {
        setImagePreview(initialData.foto);
      }
    } else {
      setFormData({
        nama: '',
        namaIlmiah: '',
        kategori: 'Penyakit Jamur',
        tingkatKeparahan: 'Sedang',
        deskripsi: '',
        foto: '',
        gejala: '',
        tanaman: '',
        penyebab: '',
        penularan: '',
        pencegahan: '',
        pengendalianKimiawi: '',
        pengendalianOrganik: ''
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
      gejala: formData.gejala.split('\n').filter(item => item.trim() !== ''),
      tanaman: formData.tanaman.split('\n').filter(item => item.trim() !== ''),
      penyebab: formData.penyebab.split('\n').filter(item => item.trim() !== ''),
      pengendalian: {
        pencegahan: formData.pencegahan.split('\n').filter(item => item.trim() !== ''),
        pengendalianKimiawi: formData.pengendalianKimiawi.split('\n').filter(item => item.trim() !== ''),
        pengendalianOrganik: formData.pengendalianOrganik.split('\n').filter(item => item.trim() !== '')
      }
    });
  };

  const kategoriOptions = [
    'Penyakit Jamur',
    'Penyakit Virus',
    'Penyakit Bakteri',
    'Penyakit Nematoda'
  ];

  const keparahanOptions = ['Rendah', 'Sedang', 'Tinggi', 'Sangat Tinggi'];

  return (
    <FormModal isOpen={isOpen} onClose={onClose} title={title} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nama */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nama Penyakit</label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="Contoh: Bercak Daun"
            />
          </div>

          {/* Nama Ilmiah */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nama Ilmiah</label>
            <input
              type="text"
              name="namaIlmiah"
              value={formData.namaIlmiah}
              onChange={handleChange}
              className="input-field italic"
              placeholder="Contoh: Cercospora spp."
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

          {/* Tingkat Keparahan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tingkat Keparahan</label>
            <select
              name="tingkatKeparahan"
              value={formData.tingkatKeparahan}
              onChange={handleChange}
              className="input-field"
            >
              {keparahanOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* URL Foto */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">URL Foto Penyakit</label>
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
              placeholder="Deskripsi penyakit..."
            ></textarea>
          </div>

          {/* Penularan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Penularan</label>
            <textarea
              name="penularan"
              value={formData.penularan}
              onChange={handleChange}
              rows="2"
              className="input-field"
              placeholder="Cara penularan..."
            ></textarea>
          </div>

          {/* Gejala */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gejala (Satu per baris)</label>
            <textarea
              name="gejala"
              value={formData.gejala}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Bercak pada daun&#10;Daun menguning&#10;Rontok"
            ></textarea>
          </div>

          {/* Penyebab */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Penyebab (Satu per baris)</label>
            <textarea
              name="penyebab"
              value={formData.penyebab}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Jamur Cercospora&#10;Kelembaban tinggi"
            ></textarea>
          </div>

          {/* Tanaman Rentan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tanaman Rentan (Satu per baris)</label>
            <textarea
              name="tanaman"
              value={formData.tanaman}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Tomat&#10;Cabai&#10;Kentang"
            ></textarea>
          </div>

          {/* Pencegahan */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pencegahan (Satu per baris)</label>
            <textarea
              name="pencegahan"
              value={formData.pencegahan}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Gunakan varietas tahan&#10;Jaga jarak tanam"
            ></textarea>
          </div>

          {/* Pengendalian Kimiawi */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pengendalian Kimiawi (Satu per baris)</label>
            <textarea
              name="pengendalianKimiawi"
              value={formData.pengendalianKimiawi}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Fungisida tembaga&#10;Mankozeb"
            ></textarea>
          </div>

          {/* Pengendalian Organik */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pengendalian Organik (Satu per baris)</label>
            <textarea
              name="pengendalianOrganik"
              value={formData.pengendalianOrganik}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Ekstrak bawang putih&#10;Neem oil"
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

export default PenyakitForm;
