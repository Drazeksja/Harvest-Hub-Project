// Image compression and upload utility
// Handles large images by compressing them before upload

export const compressImage = async (file, maxSizeMB = 1, maxWidthOrHeight = 1920) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions while maintaining aspect ratio
        if (width > height) {
          if (width > maxWidthOrHeight) {
            height = (height * maxWidthOrHeight) / width;
            width = maxWidthOrHeight;
          }
        } else {
          if (height > maxWidthOrHeight) {
            width = (width * maxWidthOrHeight) / height;
            height = maxWidthOrHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Start with quality 0.9 and reduce if needed
        let quality = 0.9;
        const compress = () => {
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Kompresi gambar gagal'));
                return;
              }

              const sizeMB = blob.size / 1024 / 1024;
              
              // If still too large and quality can be reduced, try again
              if (sizeMB > maxSizeMB && quality > 0.5) {
                quality -= 0.1;
                compress();
              } else {
                // Create a new File object from the blob
                const compressedFile = new File([blob], file.name, {
                  type: 'image/jpeg',
                  lastModified: Date.now()
                });
                
                console.log(`Original: ${(file.size / 1024 / 1024).toFixed(2)}MB → Compressed: ${sizeMB.toFixed(2)}MB (${quality * 100}% quality)`);
                resolve(compressedFile);
              }
            },
            'image/jpeg',
            quality
          );
        };

        compress();
      };

      img.onerror = () => reject(new Error('Gagal memuat gambar'));
      img.src = e.target.result;
    };

    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
};

export const uploadToSupabase = async (supabase, file, path, onProgress) => {
  try {
    // Validate file
    if (!file.type.startsWith('image/')) {
      throw new Error('File harus berupa gambar');
    }

    // Compress image if larger than 1MB
    let fileToUpload = file;
    const fileSizeMB = file.size / 1024 / 1024;
    
    if (fileSizeMB > 1) {
      console.log('Compressing image...');
      if (onProgress) onProgress({ stage: 'compressing', percent: 0 });
      
      fileToUpload = await compressImage(file, 1, 1920);
      
      if (onProgress) onProgress({ stage: 'compressing', percent: 100 });
    }

    // Upload to Supabase
    if (onProgress) onProgress({ stage: 'uploading', percent: 0 });
    
    const { data, error } = await supabase.storage
      .from('products')
      .upload(path, fileToUpload, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) throw error;

    if (onProgress) onProgress({ stage: 'uploading', percent: 100 });

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('products')
      .getPublicUrl(path);

    return { success: true, url: publicUrl, data };
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};
