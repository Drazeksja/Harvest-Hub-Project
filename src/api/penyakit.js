import axios from 'axios';
import { API_BASE_URL } from '../utils';

const API_URL = `${API_BASE_URL}/penyakit`;

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('harvesthub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('harvesthub_token');
      localStorage.removeItem('harvesthub_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// GET all penyakit
export const getAllPenyakit = async (params = {}) => {
  try {
    const response = await api.get('/', { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// GET penyakit by ID
export const getPenyakitById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// POST create penyakit
export const createPenyakit = async (data) => {
  try {
    const response = await api.post('/', data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// PUT update penyakit
export const updatePenyakit = async (id, data) => {
  try {
    const response = await api.put(`/${id}`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// DELETE penyakit
export const deletePenyakit = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Search penyakit
export const searchPenyakit = async (query) => {
  try {
    const response = await api.get('/search', { params: { q: query } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Filter penyakit by kategori
export const filterPenyakitByKategori = async (kategori) => {
  try {
    const response = await api.get('/filter', { params: { kategori } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get penyakit by tingkat keparahan
export const getPenyakitByKeparahan = async (tingkat) => {
  try {
    const response = await api.get('/keparahan', { params: { tingkat } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;