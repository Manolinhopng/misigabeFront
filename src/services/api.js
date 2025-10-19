const API_URL = 'http://localhost:3000/api';

const api = {
  // Autenticación
  login: async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error('Error en login');
    return response.json();
  },

  register: async (nombre, email, password) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password })
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Error en el registro');
    }
    return response.json();
  },

  // Equipos
  getEquipos: async (token) => {
    const response = await fetch(`${API_URL}/equipos`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Error al obtener equipos');
    return response.json();
  },

  createEquipo: async (token, equipo) => {
    const response = await fetch(`${API_URL}/equipos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(equipo)
    });
    if (!response.ok) throw new Error('Error al crear equipo');
    return response.json();
  },

  updateEquipo: async (token, id, equipo) => {
    const response = await fetch(`${API_URL}/equipos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(equipo)
    });
    if (!response.ok) throw new Error('Error al actualizar equipo');
    return response.json();
  },

  deleteEquipo: async (token, id) => {
    const response = await fetch(`${API_URL}/equipos/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Error al eliminar equipo');
    return response.json();
  },

  // Préstamos
  getPrestamos: async (token) => {
    const response = await fetch(`${API_URL}/prestamos`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Error al obtener préstamos');
    return response.json();
  },

  createPrestamo: async (token, prestamo) => {
    const response = await fetch(`${API_URL}/prestamos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(prestamo)
    });
    if (!response.ok) throw new Error('Error al crear préstamo');
    return response.json();
  },

  updatePrestamo: async (token, id, prestamo) => {
    const response = await fetch(`${API_URL}/prestamos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(prestamo)
    });
    if (!response.ok) throw new Error('Error al actualizar préstamo');
    return response.json();
  },

  // Salas y Reservas
  getSalas: async (token) => {
    const res = await fetch(`${API_URL}/salas`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Error al obtener salas');
    return res.json();
  },

  getReservas: async (token) => {
    const res = await fetch(`${API_URL}/reservas`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Error al obtener reservas');
    return res.json();
  },

  createReserva: async (token, reserva) => {
    const res = await fetch(`${API_URL}/reservas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(reserva)
    });
    if (!res.ok) throw new Error('Error al crear reserva');
    return res.json();
  },

  updateReserva: async (token, id, datos) => {
    const res = await fetch(`${API_URL}/reservas/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(datos)
    });
    if (!res.ok) throw new Error('Error al actualizar reserva');
    return res.json();
  },

  // Reportes
  exportToExcel: async (token) => {
    const response = await fetch(`${API_URL}/reportes/excel`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Error al exportar');
    return response.blob();
  },

  getReportePrestamosPorMes: async (token) => {
    const res = await fetch(`${API_URL}/reportes/prestamos-por-mes`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Error al obtener reporte');
    return res.json();
  },
};

export default api; // ✅ Exportación por defecto