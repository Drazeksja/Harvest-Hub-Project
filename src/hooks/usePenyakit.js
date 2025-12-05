import { useState, useEffect, useCallback } from 'react';
import penyakitService from '../services/penyakitService';
import { supabase } from '../lib/supabaseClient';

export const usePenyakit = (params = {}) => {
  const [penyakit, setPenyakit] = useState(() => {
    if (Object.keys(params).length === 0) {
      return penyakitService.getLocal();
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

  const fetchPenyakit = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await penyakitService.getAll(params);
      setPenyakit(response.data);
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages
      });
    } catch (err) {
      setError(err.message || 'Gagal memuat data penyakit');
      console.error('Error fetching penyakit:', err);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    if (penyakit.length > 0 && loading) {
      setLoading(false);
    }

    fetchPenyakit();

    const penyakitChannel = supabase
      .channel('penyakit_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'penyakit' },
        (payload) => {
          console.log('Penyakit realtime update:', payload);
          fetchPenyakit();
        }
      )
      .subscribe();

    const hiddenChannel = supabase
      .channel('hidden_items_penyakit_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'hidden_items' },
        (payload) => {
          console.log('Hidden items realtime update:', payload);
          fetchPenyakit();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(penyakitChannel);
      supabase.removeChannel(hiddenChannel);
    };
  }, [fetchPenyakit]);

  const refresh = () => {
    fetchPenyakit();
  };

  return {
    penyakit,
    loading,
    error,
    pagination,
    refresh
  };
};

export const usePenyakitById = (id) => {
  const [penyakit, setPenyakit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPenyakit = useCallback(async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await penyakitService.getById(id);
      setPenyakit(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat detail penyakit');
      console.error('Error fetching penyakit:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPenyakit();

    const channel = supabase
      .channel(`penyakit_${id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'penyakit', filter: `id=eq.${id}` },
        () => {
          fetchPenyakit();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchPenyakit, id]);

  return { penyakit, loading, error };
};

export const usePenyakitMutations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createPenyakit = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await penyakitService.create(data);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Gagal menambah penyakit');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const updatePenyakit = async (id, data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await penyakitService.update(id, data);
      return { success: true, data: result };
    } catch (err) {
      setError(err.message || 'Gagal mengupdate penyakit');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deletePenyakit = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const result = await penyakitService.delete(id);
      return { success: true, ...result };
    } catch (err) {
      setError(err.message || 'Gagal menghapus penyakit');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    createPenyakit,
    updatePenyakit,
    deletePenyakit,
    loading,
    error
  };
};

export const useSearchPenyakit = () => {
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
      const data = await penyakitService.search(query);
      setResults(data);
    } catch (err) {
      setError(err.message || 'Gagal mencari penyakit');
      console.error('Error searching penyakit:', err);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, search };
};