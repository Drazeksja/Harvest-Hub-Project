import React, { useState, useRef } from 'react';
import { User, Mail, Calendar, Edit2, LogOut, Heart, Shield, Camera, Moon, Sun } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../hooks/useFavorites';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';
import { formatDate, getInitials } from '../utils/helpers';
import ConfirmModal from '../components/modal/ConfirmModal';
import FormModal from '../components/modal/FormModal';

const ProfilePage = () => {
  const { user, logout, updateProfile, uploadAvatar } = useAuth();
  const { getFavoritesCount } = useFavorites();
  const { theme, toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const { success, error } = useToast();
  const fileInputRef = useRef(null);
  
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
    success('Berhasil keluar');
  };

  const handleUpdateProfile = async () => {
    const result = await updateProfile(editForm);
    if (result.success) {
      setShowEditModal(false);
      success('Profil berhasil diperbarui');
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    const result = await uploadAvatar(file);
    setUploadingAvatar(false);

    if (result.success) {
      success('Foto profil berhasil diperbarui');
    } else {
      error(result.error || 'Gagal mengupload foto');
    }
  };

  const handleThemeToggle = () => {
    toggleTheme();
    success(`Tema ${isDark ? 'terang' : 'gelap'} diaktifkan`);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Anda Belum Login</h2>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Login Sekarang
          </button>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Favorit', value: getFavoritesCount(), icon: Heart, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/30' },
    { label: 'Bergabung', value: formatDate(user.created_at), icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-4xl mx-auto px-4">
        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden mb-6 transition-colors">
          {/* Header with Gradient */}
          <div className="h-32 bg-gradient-to-br from-primary-500 to-primary-700 relative">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-2xl" />
            </div>
          </div>

          {/* Profile Info */}
          <div className="relative px-6 pb-6">
            {/* Avatar */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-16 mb-6">
              <div className="relative group">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="w-32 h-32 rounded-full object-cover shadow-xl border-4 border-white dark:border-gray-800"
                  />
                ) : (
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl border-4 border-white dark:border-gray-800">
                    {getInitials(user.name)}
                  </div>
                )}
                
                {/* Camera Button Overlay */}
                <button
                  onClick={handleAvatarClick}
                  disabled={uploadingAvatar}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                >
                  <Camera className="w-8 h-8 text-white" />
                </button>
                
                {/* Hidden File Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>
              
              <div className="flex-1 text-center sm:text-left sm:mb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
              </div>
              <button
                onClick={() => setShowEditModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profil
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {stats.map((stat, index) => (
                <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Account Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <User className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Nama Lengkap</p>
                  <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <Shield className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Role</p>
                  <p className="font-medium text-gray-900 dark:text-white capitalize">{user.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Bergabung Sejak</p>
                  <p className="font-medium text-gray-900 dark:text-white">{formatDate(user.created_at)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {/* Theme Toggle Button */}
          <button
            onClick={handleThemeToggle}
            className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3">
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
              <span className="font-medium text-gray-900 dark:text-white">
                {isDark ? 'Mode Terang' : 'Mode Gelap'}
              </span>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors ${isDark ? 'bg-indigo-600' : 'bg-gray-300'} relative`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${isDark ? 'translate-x-7' : 'translate-x-1'}`} />
            </div>
          </button>

          <button
            onClick={() => navigate('/favorites')}
            className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-red-600" />
              <span className="font-medium text-gray-900 dark:text-white">Favorit Saya</span>
            </div>
            <span className="text-gray-400 dark:text-gray-500">→</span>
          </button>

          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl hover:shadow-md transition-shadow text-red-600"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Keluar</span>
            </div>
          </button>
        </div>

        {/* Logout Confirmation */}
        <ConfirmModal
          isOpen={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          onConfirm={handleLogout}
          title="Keluar dari Akun"
          message="Apakah Anda yakin ingin keluar?"
          type="warning"
          confirmText="Ya, Keluar"
        />

        {/* Edit Profile Modal */}
        <FormModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          title="Edit Profil"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Masukkan email"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleUpdateProfile}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Simpan
              </button>
            </div>
          </div>
        </FormModal>
      </div>
    </div>
  );
};

export default ProfilePage;