import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../../hooks/useFavorites';
import { useToast } from '../../contexts/ToastContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const FavoriteButton = ({ item, type }) => {
  const { isFavorited, toggleFavorite } = useFavorites();
  const { user } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const favorited = isFavorited(item.id, type);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if user is logged in
    if (!user) {
      error('Silakan login terlebih dahulu');
      navigate('/login');
      return;
    }

    if (isProcessing) return; // Prevent double clicks
    
    setIsProcessing(true);
    
    try {
      await toggleFavorite({ ...item, type });
      
      // Show success message
      if (favorited) {
        success('Dihapus dari favorit');
      } else {
        success('Ditambahkan ke favorit');
      }
    } catch (err) {
      error('Gagal mengubah favorit');
      console.error('Toggle favorite error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isProcessing}
      className={`p-2 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95 ${
        favorited
          ? 'bg-red-100 text-red-600 hover:bg-red-200'
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
      } ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      title={favorited ? 'Hapus dari favorit' : 'Tambah ke favorit'}
    >
      <Heart
        className={`w-5 h-5 transition-all duration-300 ${
          favorited ? 'fill-current scale-110' : ''
        }`}
      />
    </button>
  );
};

export default FavoriteButton;