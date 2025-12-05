import axios from 'axios';
import { API_BASE_URL } from '../utils';

const API_URL = `${API_BASE_URL}/obat`;

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor untuk token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('harvesthub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor untuk error handling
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

// GET all obat
export const getAllObat = async (params = {}) => {
  try {
    const response = await api.get('/', { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// GET obat by ID
export const getObatById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// POST create obat
export const createObat = async (data) => {
  try {
    const response = await api.post('/', data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// PUT update obat
export const updateObat = async (id, data) => {
  try {
    const response = await api.put(`/${id}`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// DELETE obat
export const deleteObat = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Search obat
export const searchObat = async (query) => {
  try {
    const response = await api.get('/search', { params: { q: query } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Filter obat by jenis
export const filterObatByJenis = async (jenis) => {
  try {
    const response = await api.get('/filter', { params: { jenis } });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;