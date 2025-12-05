import axios from 'axios';
import { API_BASE_URL } from '../utils';

const API_URL = `${API_BASE_URL}/alat`;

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

// GET all alat
export const getAllAlat = async (params = {}) => {
  try {
    const response = await api.get('/', { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// GET alat by ID
export const getAlatById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// POST create alat
export const createAlat = async (data) => {
  try {
    const response = await api.post('/', data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// PUT update alat
export const updateAlat = async (id, data) => {
  try {
    const response = await api.put(`/${id}`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// DELETE alat
export const deleteAlat = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Search alat
export const searchAlat = async (query) => {
  try {
    const response = await api.get('/search', { params: { q: query } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Filter alat by kategori
export const filterAlatByKategori = async (kategori) => {
  try {
    const response = await api.get('/filter', { params: { kategori } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;