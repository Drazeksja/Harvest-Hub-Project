import { supabase } from '../lib/supabaseClient';
import alatData from '../data/alat';

const alatService = {
  getLocal: () => {
    return alatData;
  },

  getHiddenItems: async (userId) => {
    if (!userId) return [];
    
    const { data, error } = await supabase
      .from('hidden_items')
      .select('item_id')
      .eq('user_id', userId)
      .eq('item_type', 'alat');

    if (error) {
      console.error('Error fetching hidden items:', error);
      return [];
    }

    return (data || []).map(item => item.item_id);
  },

  getAll: async (params = {}) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const hiddenIds = user ? await alatService.getHiddenItems(user.id) : [];

      let query = supabase
        .from('alat')
        .select('*')
        .order('created_at', { ascending: false });

      const { data: supabaseData, error } = await query;
      
      if (error) {
        console.error('Supabase fetch error:', error);
        const filteredLocal = alatData.filter(item => !hiddenIds.includes(item.id));
        return {
          data: filteredLocal,
          total: filteredLocal.length,
          page: 1,
          limit: params.limit || 10,
          totalPages: Math.ceil(filteredLocal.length / (params.limit || 10))
        };
      }

      const mappedSupabaseData = (supabaseData || []).map(item => ({
        ...item,
        isDefault: false
      }));

      const markedAlatData = alatData
        .filter(item => !hiddenIds.includes(item.id))
        .map(item => ({ ...item, isDefault: true }));
      
      let combinedData = [...markedAlatData, ...mappedSupabaseData];

      if (params.kategori) {
        combinedData = combinedData.filter(item => 
          item.kategori?.toLowerCase().includes(params.kategori.toLowerCase())
        );
      }

      if (params.merek) {
        combinedData = combinedData.filter(item => 
          item.merek?.toLowerCase().includes(params.merek.toLowerCase())
        );
      }

      if (params.search) {
        const searchLower = params.search.toLowerCase();
        combinedData = combinedData.filter(item =>
          item.nama?.toLowerCase().includes(searchLower) ||
          item.deskripsi?.toLowerCase().includes(searchLower) ||
          item.merek?.toLowerCase().includes(searchLower)
        );
      }

      if (params.featured) {
        combinedData = combinedData.filter(item => item.featured);
      }

      if (params.sort === 'price_asc') {
        combinedData.sort((a, b) => (a.harga || 0) - (b.harga || 0));
      } else if (params.sort === 'price_desc') {
        combinedData.sort((a, b) => (b.harga || 0) - (a.harga || 0));
      } else if (params.sort === 'rating') {
        combinedData.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      }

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

  getById: async (id) => {
    const localItem = alatData.find(item => item.id == id);
    if (localItem) return { ...localItem, isDefault: true };

    const { data, error } = await supabase
      .from('alat')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return { ...data, isDefault: false };
  },

  create: async (newData) => {
    const dbData = {
      nama: newData.nama,
      kategori: newData.kategori,
      merek: newData.merek,
      harga: newData.harga,
      stok: newData.stok,
      deskripsi: newData.deskripsi,
      spesifikasi: newData.spesifikasi,
      keunggulan: newData.keunggulan,
      penggunaan: newData.penggunaan,
      perawatan: newData.perawatan,
      garansi: newData.garansi,
      foto: newData.foto,
      rating: 0,
      terjual: 0,
      review: 0,
      featured: false,
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('alat')
      .insert([dbData])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  update: async (id, updateData) => {
    const isLocal = alatData.some(item => item.id == id);
    if (isLocal) {
      throw new Error('Data bawaan tidak dapat diubah. Silakan tambah produk baru.');
    }

    const { data, error } = await supabase
      .from('alat')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  delete: async (id) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const isLocal = alatData.some(item => item.id == id);
    
    if (isLocal) {
      const { error } = await supabase
        .from('hidden_items')
        .insert([{
          user_id: user.id,
          item_id: id,
          item_type: 'alat'
        }]);

      if (error && error.code !== '23505') {
        throw error;
      }

      return { 
        success: true, 
        message: 'Data bawaan berhasil disembunyikan',
        isDefault: true 
      };
    }

    const { error } = await supabase
      .from('alat')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true, message: 'Alat berhasil dihapus', isDefault: false };
  },

  isDefaultItem: (id) => {
    return alatData.some(item => item.id == id);
  },

  search: async (queryText) => {
    const { data: { user } } = await supabase.auth.getUser();
    const hiddenIds = user ? await alatService.getHiddenItems(user.id) : [];

    const searchLower = queryText.toLowerCase();
    const localResults = alatData
      .filter(item => !hiddenIds.includes(item.id))
      .filter(item =>
        item.nama?.toLowerCase().includes(searchLower) ||
        item.deskripsi?.toLowerCase().includes(searchLower)
      )
      .map(item => ({ ...item, isDefault: true }));

    const { data: supabaseResults, error } = await supabase
      .from('alat')
      .select('*')
      .or(`nama.ilike.%${queryText}%,deskripsi.ilike.%${queryText}%`)
      .limit(10);

    if (error) console.error('Supabase search error:', error);

    const mappedResults = (supabaseResults || []).map(item => ({ ...item, isDefault: false }));
    return [...localResults, ...mappedResults];
  },

  getFeatured: async (limit = 6) => {
    const { data: { user } } = await supabase.auth.getUser();
    const hiddenIds = user ? await alatService.getHiddenItems(user.id) : [];

    const localFeatured = alatData
      .filter(item => !hiddenIds.includes(item.id))
      .filter(item => item.featured)
      .map(item => ({ ...item, isDefault: true }));

    const { data: supabaseFeatured, error } = await supabase
      .from('alat')
      .select('*')
      .eq('featured', true)
      .limit(limit);
    
    if (error) console.error('Supabase featured error:', error);

    const mappedFeatured = (supabaseFeatured || []).map(item => ({ ...item, isDefault: false }));
    const combined = [...localFeatured, ...mappedFeatured];
    return combined.slice(0, limit);
  }
};

export default alatService;