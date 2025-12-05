import { supabase } from '../lib/supabaseClient';
import obatData from '../data/obat';

const obatService = {
  // Get Local Data Only (Fast)
  getLocal: () => {
    return obatData;
  },

  // Get hidden items for current user
  getHiddenItems: async (userId) => {
    if (!userId) return [];
    
    const { data, error } = await supabase
      .from('hidden_items')
      .select('item_id')
      .eq('user_id', userId)
      .eq('item_type', 'obat');

    if (error) {
      console.error('Error fetching hidden items:', error);
      return [];
    }

    return (data || []).map(item => item.item_id);
  },

  // GET all obat (Combine Local + Supabase, exclude hidden)
  getAll: async (params = {}) => {
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      // Get hidden items for this user
      const hiddenIds = user ? await obatService.getHiddenItems(user.id) : [];

      // 1. Fetch from Supabase
      let query = supabase
        .from('obat')
        .select('*')
        .order('created_at', { ascending: false });

      const { data: supabaseData, error } = await query;
      
      if (error) {
        console.error('Supabase fetch error:', error);
        // Fallback to local data if Supabase fails
        const filteredLocal = obatData.filter(item => !hiddenIds.includes(item.id));
        return {
          data: filteredLocal,
          total: filteredLocal.length,
          page: 1,
          limit: params.limit || 10,
          totalPages: Math.ceil(filteredLocal.length / (params.limit || 10))
        };
      }

      // Map Supabase snake_case to camelCase
      const mappedSupabaseData = (supabaseData || []).map(item => ({
        ...item,
        bahanAktif: item.bahan_aktif || item.bahanAktif,
        dosisAnjuran: item.dosis_anjuran || item.dosisAnjuran,
        caraPakai: item.cara_pakai || item.caraPakai,
        targetHama: item.target_hama || item.targetHama,
        masaKadaluarsa: item.masa_kadaluarsa || item.masaKadaluarsa,
        nomorRegistrasi: item.nomor_registrasi || item.nomorRegistrasi,
        isDefault: false
      }));

      // 2. Combine Data - mark default items and filter hidden
      const markedObatData = obatData
        .filter(item => !hiddenIds.includes(item.id)) // Exclude hidden items
        .map(item => ({ ...item, isDefault: true }));
      
      let combinedData = [...markedObatData, ...mappedSupabaseData];

      // 3. Client-side Filtering
      if (params.jenis) {
        combinedData = combinedData.filter(item => 
          item.jenis?.toLowerCase().includes(params.jenis.toLowerCase())
        );
      }

      if (params.kategori) {
        combinedData = combinedData.filter(item => 
          item.kategori?.toLowerCase().includes(params.kategori.toLowerCase())
        );
      }

      if (params.search) {
        const searchLower = params.search.toLowerCase();
        combinedData = combinedData.filter(item =>
          item.nama?.toLowerCase().includes(searchLower) ||
          item.deskripsi?.toLowerCase().includes(searchLower) ||
          item.bahanAktif?.toLowerCase().includes(searchLower)
        );
      }

      if (params.featured) {
        combinedData = combinedData.filter(item => item.featured);
      }

      // 4. Client-side Sorting
      if (params.sort === 'price_asc') {
        combinedData.sort((a, b) => (a.harga || 0) - (b.harga || 0));
      } else if (params.sort === 'price_desc') {
        combinedData.sort((a, b) => (b.harga || 0) - (a.harga || 0));
      } else if (params.sort === 'rating') {
        combinedData.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      } else if (params.sort === 'terjual') {
        combinedData.sort((a, b) => (b.terjual || 0) - (a.terjual || 0));
      }

      // 5. Client-side Pagination
      const page = parseInt(params.page) || 1;
      const limit = parseInt(params.limit) || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = combinedData.slice(startIndex, endIndex);

      return {
        data: paginatedData,
        total: combinedData.length,
        page,
        limit,
        totalPages: Math.ceil(combinedData.length / limit)
      };

    } catch (err) {
      console.error('Error in getAll:', err);
      return { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
    }
  },

  // GET by ID
  getById: async (id) => {
    // 1. Check Local Data first
    const localItem = obatData.find(item => item.id == id);
    if (localItem) return { ...localItem, isDefault: true };

    // 2. Check Supabase
    const { data, error } = await supabase
      .from('obat')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    
    // Map snake_case to camelCase
    return {
      ...data,
      bahanAktif: data.bahan_aktif || data.bahanAktif,
      dosisAnjuran: data.dosis_anjuran || data.dosisAnjuran,
      caraPakai: data.cara_pakai || data.caraPakai,
      targetHama: data.target_hama || data.targetHama,
      masaKadaluarsa: data.masa_kadaluarsa || data.masaKadaluarsa,
      nomorRegistrasi: data.nomor_registrasi || data.nomorRegistrasi,
      isDefault: false
    };
  },

  // CREATE (Supabase Only)
  create: async (newData) => {
    // Map camelCase to snake_case
    const dbData = {
      nama: newData.nama,
      jenis: newData.jenis,
      kategori: newData.kategori,
      harga: newData.harga,
      stok: newData.stok,
      satuan: newData.satuan,
      deskripsi: newData.deskripsi,
      bahan_aktif: newData.bahanAktif,
      kegunaan: newData.kegunaan,
      dosis_anjuran: newData.dosisAnjuran,
      cara_pakai: newData.caraPakai,
      target_hama: newData.targetHama,
      tanaman: newData.tanaman,
      peringatan: newData.peringatan,
      masa_kadaluarsa: newData.masaKadaluarsa,
      produsen: newData.produsen,
      nomor_registrasi: newData.nomorRegistrasi,
      foto: newData.foto,
      rating: 0,
      terjual: 0,
      review: 0,
      featured: false,
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('obat')
      .insert([dbData])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // UPDATE (Supabase Only - Local data is read-only)
  update: async (id, updateData) => {
    // Check if it's a local item
    const isLocal = obatData.some(item => item.id == id);
    if (isLocal) {
      throw new Error('Data bawaan tidak dapat diubah. Silakan tambah produk baru.');
    }

    // Map camelCase to snake_case
    const dbData = {
      ...updateData,
      bahan_aktif: updateData.bahanAktif,
      dosis_anjuran: updateData.dosisAnjuran,
      cara_pakai: updateData.caraPakai,
      target_hama: updateData.targetHama,
      masa_kadaluarsa: updateData.masaKadaluarsa,
      nomor_registrasi: updateData.nomorRegistrasi
    };

    // Remove undefined keys
    Object.keys(dbData).forEach(key => dbData[key] === undefined && delete dbData[key]);

    const { data, error } = await supabase
      .from('obat')
      .update(dbData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // DELETE - Now hides default items, deletes user items
  delete: async (id) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    // Check if it's a local item
    const isLocal = obatData.some(item => item.id == id);
    
    if (isLocal) {
      // Add to hidden_items table
      const { error } = await supabase
        .from('hidden_items')
        .insert([{
          user_id: user.id,
          item_id: id,
          item_type: 'obat'
        }]);

      if (error && error.code !== '23505') { // Ignore duplicate error
        throw error;
      }

      return { 
        success: true, 
        message: 'Data bawaan berhasil disembunyikan',
        isDefault: true 
      };
    }

    // Delete from Supabase
    const { error } = await supabase
      .from('obat')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true, message: 'Obat berhasil dihapus', isDefault: false };
  },

  // Check if item is default
  isDefaultItem: (id) => {
    return obatData.some(item => item.id == id);
  },

  // SEARCH
  search: async (queryText) => {
    const { data: { user } } = await supabase.auth.getUser();
    const hiddenIds = user ? await obatService.getHiddenItems(user.id) : [];

    // Search Local
    const searchLower = queryText.toLowerCase();
    const localResults = obatData
      .filter(item => !hiddenIds.includes(item.id))
      .filter(item =>
        item.nama?.toLowerCase().includes(searchLower) ||
        item.deskripsi?.toLowerCase().includes(searchLower)
      )
      .map(item => ({ ...item, isDefault: true }));

    // Search Supabase
    const { data: supabaseResults, error } = await supabase
      .from('obat')
      .select('*')
      .or(`nama.ilike.%${queryText}%,deskripsi.ilike.%${queryText}%`)
      .limit(10);

    if (error) console.error('Supabase search error:', error);

    const mappedSupabaseResults = (supabaseResults || []).map(item => ({
      ...item,
      bahanAktif: item.bahan_aktif,
      dosisAnjuran: item.dosis_anjuran,
      caraPakai: item.cara_pakai,
      targetHama: item.target_hama,
      masaKadaluarsa: item.masa_kadaluarsa,
      nomorRegistrasi: item.nomor_registrasi,
      isDefault: false
    }));

    return [...localResults, ...mappedSupabaseResults];
  },

  // Get featured
  getFeatured: async (limit = 6) => {
    const { data: { user } } = await supabase.auth.getUser();
    const hiddenIds = user ? await obatService.getHiddenItems(user.id) : [];

    // Get Local Featured
    const localFeatured = obatData
      .filter(item => !hiddenIds.includes(item.id))
      .filter(item => item.featured)
      .map(item => ({ ...item, isDefault: true }));

    // Get Supabase Featured
    const { data: supabaseFeatured, error } = await supabase
      .from('obat')
      .select('*')
      .eq('featured', true)
      .limit(limit);
    
    if (error) console.error('Supabase featured error:', error);

    const mappedSupabaseFeatured = (supabaseFeatured || []).map(item => ({
      ...item,
      bahanAktif: item.bahan_aktif,
      dosisAnjuran: item.dosis_anjuran,
      caraPakai: item.cara_pakai,
      targetHama: item.target_hama,
      masaKadaluarsa: item.masa_kadaluarsa,
      nomorRegistrasi: item.nomor_registrasi,
      isDefault: false
    }));

    const combined = [...localFeatured, ...mappedSupabaseFeatured];
    return combined.slice(0, limit);
  }
};

export default obatService;