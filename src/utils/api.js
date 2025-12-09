import axios from 'axios';
import { auth } from '@/firebase';

// Configuración base de axios
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.ejemplo.com', // Configura tu URL base
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token automáticamente a cada petición
apiClient.interceptors.request.use(
  async (config) => {
    try {
      // Obtener el token del usuario autenticado en Firebase
      const user = auth.currentUser;
      if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error al obtener el token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar respuestas y errores globalmente
apiClient.interceptors.response.use(
  (response) => {
    // Retornar solo la data de la respuesta
    return response.data;
  },
  (error) => {
    // Manejo de errores global
    const errorMessage = error.response?.data?.message || error.message || 'Error en la petición';
    console.error('Error en la API:', errorMessage);
    
    // Puedes agregar lógica adicional aquí (ej: redirect si es 401)
    if (error.response?.status === 401) {
      // Token expirado o no autorizado
      console.warn('Sesión expirada o no autorizada');
    }
    
    return Promise.reject(error);
  }
);

/**
 * Utilidad general para peticiones HTTP
 */
const api = {
  /**
   * Petición GET
   * @param {string} url - Endpoint de la API
   * @param {object} config - Configuración adicional de axios
   * @returns {Promise} Respuesta de la API
   */
  get: async (url, config = {}) => {
    try {
      const response = await apiClient.get(url, config);
      return { success: true, data: response };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Petición POST
   * @param {string} url - Endpoint de la API
   * @param {object} data - Datos a enviar
   * @param {object} config - Configuración adicional de axios
   * @returns {Promise} Respuesta de la API
   */
  post: async (url, data = {}, config = {}) => {
    try {
      const response = await apiClient.post(url, data, config);
      return { success: true, data: response };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Petición PUT
   * @param {string} url - Endpoint de la API
   * @param {object} data - Datos a enviar
   * @param {object} config - Configuración adicional de axios
   * @returns {Promise} Respuesta de la API
   */
  put: async (url, data = {}, config = {}) => {
    try {
      const response = await apiClient.put(url, data, config);
      return { success: true, data: response };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Petición PATCH
   * @param {string} url - Endpoint de la API
   * @param {object} data - Datos a enviar
   * @param {object} config - Configuración adicional de axios
   * @returns {Promise} Respuesta de la API
   */
  patch: async (url, data = {}, config = {}) => {
    try {
      const response = await apiClient.patch(url, data, config);
      return { success: true, data: response };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },

  /**
   * Petición DELETE
   * @param {string} url - Endpoint de la API
   * @param {object} config - Configuración adicional de axios
   * @returns {Promise} Respuesta de la API
   */
  delete: async (url, config = {}) => {
    try {
      const response = await apiClient.delete(url, config);
      return { success: true, data: response };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || error.message,
        status: error.response?.status 
      };
    }
  },
};

export default api;
