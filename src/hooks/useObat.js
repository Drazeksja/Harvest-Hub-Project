import { useState, useEffect, useCallback } from 'react';
import obatService from '../services/obatService';
import { supabase } from '../lib/supabaseClient';

export const useObat = (params = {}) => {
  // Initialize with local data if available
  const [obat, setObat] = useState(() => {
    // Only use local data for initial state if no filters are applied
    // or implement basic local filtering here if needed
    if (Object.keys(params).length === 0) {
      return obatService.getLocal();
    }
    return [];
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  const fetchObat = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // If we have local data and it's the first load, we might want to show it immediately
      // But we also want to fetch the latest from Supabase
      
      const response = await obatService.getAll(params);
      setObat(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages
      });
    } catch (err) {
      setError(err.message || 'Gagal memuat data obat');
      console.error('Error fetching obat:', err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    // If we initialized with local data, we can set loading to false initially
    // to show content immediately, then fetch updates in background
    if (obat.length > 0 && loading) {
      setLoading(false);
    }
    
    fetchObat();

    // Subscribe to both obat and hidden_items changes
    const obatChannel = supabase
      .channel('obat_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'obat' },
        (payload) => {
          console.log('Obat realtime update:', payload);
          fetchObat();
        }
      )
      .subscribe();

    const hiddenChannel = supabase
      .channel('hidden_items_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'hidden_items' },
        (payload) => {
          console.log('Hidden items realtime update:', payload);
          fetchObat();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(obatChannel);
      supabase.removeChannel(hiddenChannel);
    };
  }, [fetchObat]);

  const refresh = () => {
    fetchObat();
  };

  return {
    obat,
    loading,
    error,
    pagination,
    refresh
  };
};

export const useObatById = (id) => {
  const [obat, setObat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchObat = useCallback(async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await obatService.getById(id);
      setObat(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat detail obat');
      console.error('Error fetching obat:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchObat();

    const channel = supabase
      .channel(`obat_${id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'obat', filter: `id=eq.${id}` },
        () => {
          fetchObat();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchObat, id]);

  return { obat, loading, error };
};

export const useObatMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createObat = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await obatService.create(data);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Gagal menambah obat');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateObat = async (id, data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await obatService.update(id, data);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Gagal mengupdate obat');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteObat = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const result = await obatService.delete(id);
      return { success: true, ...result };
    } catch (err) {
      setError(err.message || 'Gagal menghapus obat');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    createObat,
    updateObat,
    deleteObat,
    loading,
    error
  };
};

export const useSearchObat = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = async (query) => {
    if (!query || query.trim().length === 0) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await obatService.search(query);
      setResults(data);
    } catch (err) {
      setError(err.message || 'Gagal mencari obat');
      console.error('Error searching obat:', err);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
};