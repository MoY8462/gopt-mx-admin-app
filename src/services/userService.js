import api from '@/utils/api';

const USER_API_BASE = 'https://us-central1-goptmexicana.cloudfunctions.net';

export const userService = {
  /**
   * Obtener todos los usuarios
   * @returns {Promise} Lista de usuarios
   */
  getAllUsers: async () => {
    return await api.get(`${USER_API_BASE}/obtenerTodosUsuarios`);
  },

  /**
   * Crear un nuevo usuario
   * @param {object} userData - Datos del usuario
   * @returns {Promise} Resultado de la creación
   */
  createUser: async (userData) => {
    return await api.post(`${USER_API_BASE}/guardarUsuario`, userData);
  },

  /**
   * Eliminar un usuario por email
   * @param {string} email - Email del usuario a eliminar
   * @returns {Promise} Resultado de la eliminación
   */
  deleteUser: async (email) => {
    return await api.delete(`${USER_API_BASE}/eliminarUsuario`, {
      data: { email }
    });
  },
};

export default userService;
