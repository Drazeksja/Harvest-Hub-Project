import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

const ShareButton = ({ title, text, url }) => {
  const [copied, setCopied] = useState(false);
  const { success, error } = useToast();

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Check if Web Share API is available
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: url || window.location.href
        });
        success('Berhasil dibagikan');
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(url || window.location.href);
        setCopied(true);
        success('Link berhasil disalin');
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        error('Gagal menyalin link');
        console.error('Error copying:', err);
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
      title="Bagikan"
    >
      {copied ? (
        <Check className="w-5 h-5 text-green-600" />
      ) : (
        <Share2 className="w-5 h-5" />
      )}
    </button>
  );
};

export default ShareButton;