// Configuración de la API del backend
const API_CONFIG = {
  baseURL: 'http://localhost/Proyecto-Restaurante-Italiano/api.php',
  endpoints: {
    reservas: {
      crear: '?accion=crear',
      listar: '?accion=listar',
      listarPorEstado: '?accion=listar-por-estado&estado=',
      obtener: '?accion=obtener&id=',
      actualizarEstado: '?accion=actualizar-estado',
      actualizar: '?accion=actualizar',
      eliminar: '?accion=eliminar',
      estadisticas: '?accion=estadisticas'
    },
    auth: {
      login: '?controller=auth&action=autenticar',
      logout: '?controller=auth&action=logout'
    }
  }
};

// Función auxiliar para construir URL completa
function getAPIUrl(resource, action, params = '') {
  return API_CONFIG.baseURL + API_CONFIG.endpoints[resource][action] + params;
}
