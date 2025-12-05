import { useState, useEffect, useCallback } from 'react';
import alatService from '../services/alatService';
import { supabase } from '../lib/supabaseClient';

export const useAlat = (params = {}) => {
  const [alat, setAlat] = useState(() => {
    if (Object.keys(params).length === 0) {
      return alatService.getLocal();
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

  const fetchAlat = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await alatService.getAll(params);
      setAlat(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages
      });
    } catch (err) {
      setError(err.message || 'Gagal memuat data alat');
      console.error('Error fetching alat:', err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    if (alat.length > 0 && loading) {
      setLoading(false);
    }

    fetchAlat();

    const alatChannel = supabase
      .channel('alat_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'alat' },
        (payload) => {
          console.log('Alat realtime update:', payload);
          fetchAlat();
        }
      )
      .subscribe();

    const hiddenChannel = supabase
      .channel('hidden_items_alat_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'hidden_items' },
        (payload) => {
          console.log('Hidden items realtime update:', payload);
          fetchAlat();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(alatChannel);
      supabase.removeChannel(hiddenChannel);
    };
  }, [fetchAlat]);

  const refresh = () => {
    fetchAlat();
  };

  return {
    alat,
    loading,
    error,
    pagination,
    refresh
  };
};

export const useAlatById = (id) => {
  const [alat, setAlat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAlat = useCallback(async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await alatService.getById(id);
      setAlat(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat detail alat');
      console.error('Error fetching alat:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAlat();

    const channel = supabase
      .channel(`alat_${id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'alat', filter: `id=eq.${id}` },
        () => {
          fetchAlat();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchAlat, id]);

  return { alat, loading, error };
};

export const useAlatMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createAlat = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await alatService.create(data);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Gagal menambah alat');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updateAlat = async (id, data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await alatService.update(id, data);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Gagal mengupdate alat');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteAlat = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const result = await alatService.delete(id);
      return { success: true, ...result };
    } catch (err) {
      setError(err.message || 'Gagal menghapus alat');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    createAlat,
    updateAlat,
    deleteAlat,
    loading,
    error
  };
};

export const useSearchAlat = () => {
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
      const data = await alatService.search(query);
      setResults(data);
    } catch (err) {
      setError(err.message || 'Gagal mencari alat');
      console.error('Error searching alat:', err);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
};