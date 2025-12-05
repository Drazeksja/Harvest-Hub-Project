import { supabase } from '../lib/supabaseClient';
import { penyakitData } from '../data/penyakit';

const penyakitService = {
  getLocal: () => {
    return penyakitData;
  },

  getHiddenItems: async (userId) => {
    if (!userId) return [];
    
    const { data, error } = await supabase
      .from('hidden_items')
      .select('item_id')
      .eq('user_id', userId)
      .eq('item_type', 'penyakit');

    if (error) {
      console.error('Error fetching hidden items:', error);
      return [];
    }

    return (data || []).map(item => item.item_id);
  },

  getAll: async (params = {}) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const hiddenIds = user ? await penyakitService.getHiddenItems(user.id) : [];

      let query = supabase
        .from('penyakit')
        .select('*')
        .order('created_at', { ascending: false });

      const { data: supabaseData, error } = await query;
      
      if (error) {
        console.error('Supabase fetch error:', error);
        const filteredLocal = penyakitData.filter(item => !hiddenIds.includes(item.id));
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
        namaIlmiah: item.nama_ilmiah || item.namaIlmiah,
        tingkatKeparahan: item.tingkat_keparahan || item.tingkatKeparahan,
        dampakEkonomi: item.dampak_ekonomi || item.dampakEkonomi,
        isDefault: false
      }));

      const markedPenyakitData = penyakitData
        .filter(item => !hiddenIds.includes(item.id))
        .map(item => ({ ...item, isDefault: true }));
      
      let combinedData = [...markedPenyakitData, ...mappedSupabaseData];

      if (params.kategori) {
        combinedData = combinedData.filter(item => 
          item.kategori?.toLowerCase().includes(params.kategori.toLowerCase())
        );
      }

      if (params.tingkatKeparahan) {
        combinedData = combinedData.filter(item => 
          item.tingkatKeparahan?.toLowerCase() === params.tingkatKeparahan.toLowerCase()
        );
      }

      if (params.search) {
        const searchLower = params.search.toLowerCase();
        combinedData = combinedData.filter(item =>
          item.nama?.toLowerCase().includes(searchLower) ||
          item.namaIlmiah?.toLowerCase().includes(searchLower) ||
          item.deskripsi?.toLowerCase().includes(searchLower)
        );
      }

      if (params.featured) {
        combinedData = combinedData.filter(item => item.featured);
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
    const localItem = penyakitData.find(item => item.id == id);
    if (localItem) return { ...localItem, isDefault: true };

    const { data, error } = await supabase
      .from('penyakit')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    
    return {
      ...data,
      namaIlmiah: data.nama_ilmiah || data.namaIlmiah,
      tingkatKeparahan: data.tingkat_keparahan || data.tingkatKeparahan,
      dampakEkonomi: data.dampak_ekonomi || data.dampakEkonomi,
      isDefault: false
    };
  },

  create: async (newData) => {
    const dbData = {
      nama: newData.nama,
      nama_ilmiah: newData.namaIlmiah,
      kategori: newData.kategori,
      tingkat_keparahan: newData.tingkatKeparahan,
      deskripsi: newData.deskripsi,
      gejala: newData.gejala,
      penyebab: newData.penyebab,
      penularan: newData.penularan,
      tanaman: newData.tanaman,
      pengendalian: newData.pengendalian,
      dampak_ekonomi: newData.dampakEkonomi,
      referensi: newData.referensi,
      foto: newData.foto,
      featured: false,
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('penyakit')
      .insert([dbData])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  update: async (id, updateData) => {
    const isLocal = penyakitData.some(item => item.id == id);
    if (isLocal) {
      throw new Error('Data bawaan tidak dapat diubah. Silakan tambah data baru.');
    }

    const dbData = {
      ...updateData,
      nama_ilmiah: updateData.namaIlmiah,
      tingkat_keparahan: updateData.tingkatKeparahan,
      dampak_ekonomi: updateData.dampakEkonomi
    };

    Object.keys(dbData).forEach(key => dbData[key] === undefined && delete dbData[key]);

    const { data, error } = await supabase
      .from('penyakit')
      .update(dbData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  delete: async (id) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('User not authenticated');

    const isLocal = penyakitData.some(item => item.id == id);
    
    if (isLocal) {
      const { error } = await supabase
        .from('hidden_items')
        .insert([{
          user_id: user.id,
          item_id: id,
          item_type: 'penyakit'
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
      .from('penyakit')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { success: true, message: 'Data penyakit berhasil dihapus', isDefault: false };
  },

  isDefaultItem: (id) => {
    return penyakitData.some(item => item.id == id);
  },

  search: async (queryText) => {
    const { data: { user } } = await supabase.auth.getUser();
    const hiddenIds = user ? await penyakitService.getHiddenItems(user.id) : [];

    const searchLower = queryText.toLowerCase();
    const localResults = penyakitData
      .filter(item => !hiddenIds.includes(item.id))
      .filter(item =>
        item.nama?.toLowerCase().includes(searchLower) ||
        item.namaIlmiah?.toLowerCase().includes(searchLower)
      )
      .map(item => ({ ...item, isDefault: true }));

    const { data: supabaseResults, error } = await supabase
      .from('penyakit')
      .select('*')
      .or(`nama.ilike.%${queryText}%,nama_ilmiah.ilike.%${queryText}%`)
      .limit(10);

    if (error) console.error('Supabase search error:', error);

    const mappedSupabaseResults = (supabaseResults || []).map(item => ({
      ...item,
      namaIlmiah: item.nama_ilmiah,
      tingkatKeparahan: item.tingkat_keparahan,
      dampakEkonomi: item.dampak_ekonomi,
      isDefault: false
    }));

    return [...localResults, ...mappedSupabaseResults];
  },

  getFeatured: async (limit = 6) => {
    const { data: { user } } = await supabase.auth.getUser();
    const hiddenIds = user ? await penyakitService.getHiddenItems(user.id) : [];

    const localFeatured = penyakitData
      .filter(item => !hiddenIds.includes(item.id))
      .filter(item => item.featured)
      .map(item => ({ ...item, isDefault: true }));

    const { data: supabaseFeatured, error } = await supabase
      .from('penyakit')
      .select('*')
      .eq('featured', true)
      .limit(limit);
    
    if (error) console.error('Supabase featured error:', error);

    const mappedSupabaseFeatured = (supabaseFeatured || []).map(item => ({
      ...item,
      namaIlmiah: item.nama_ilmiah,
      tingkatKeparahan: item.tingkat_keparahan,
      dampakEkonomi: item.dampak_ekonomi,
      isDefault: false
    }));

    const combined = [...localFeatured, ...mappedSupabaseFeatured];
    return combined.slice(0, limit);
  }
};

export default penyakitService;
