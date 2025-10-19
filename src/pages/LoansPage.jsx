import React, { useState, useEffect, useCallback } from 'react';
import { Plus, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '@hooks/useAuth';
import api from '@services/api';

const LoansPage = () => {
  const { token } = useAuth();
  const [prestamos, setPrestamos] = useState([]);
  const [equipos, setEquipos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    usuario: '',
    equipoId: '',
    fechaInicio: '',
    fechaFin: ''
  });
  
  const loadData = useCallback(async () => {
    if (!token) return;
    try {
      const [prestamosData, equiposData] = await Promise.all([
        api.getPrestamos(token),
        api.getEquipos(token)
      ]);
      setPrestamos(prestamosData);
      setEquipos(equiposData.filter(e => e.estado === 'disponible'));
    } catch (error) {
      console.error('Error al cargar datos:', error);
    }
  }, [token]);
  
  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.createPrestamo(token, {
        usuario: formData.usuario,
        equipoId: formData.equipoId,
        fechaInicio: formData.fechaInicio,
        fechaFin: formData.fechaFin,
        estado: 'activo'
      });
      await loadData(); // Recargar datos
      resetForm();
    } catch (error) {
      console.error('Error al crear préstamo:', error);
    }
  };

  const handleChangeEstado = async (id, nuevoEstado) => {
    try {
      await api.updatePrestamo(token, id, { estado: nuevoEstado });
      await loadData();
    } catch (error) {
      console.error('Error al actualizar préstamo:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      usuario: '',
      equipoId: '',
      fechaInicio: '',
      fechaFin: ''
    });
    setShowForm(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Préstamos</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>{showForm ? 'Cancelar' : 'Nuevo Préstamo'}</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-md p-6 border">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Registrar Nuevo Préstamo</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Usuario</label>
              <input
                type="text"
                value={formData.usuario}
                onChange={(e) => setFormData({ ...formData, usuario: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nombre del usuario"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Equipo</label>
              <select
                value={formData.equipoId}
                onChange={(e) => setFormData({ ...formData, equipoId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Seleccionar equipo disponible</option>
                {equipos.map((equipo) => (
                  <option key={equipo.id} value={equipo.id}>
                    {equipo.nombre} - {equipo.modelo} (S/N: {equipo.serial})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Inicio</label>
              <input
                type="date"
                value={formData.fechaInicio}
                onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Fin</label>
              <input
                type="date"
                value={formData.fechaFin}
                onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div className="md:col-span-2 flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Registrar Préstamo</span>
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabla de préstamos */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Equipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inicio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fin</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {prestamos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    No hay préstamos registrados
                  </td>
                </tr>
              ) : (
                prestamos.map((prestamo) => (
                  <tr key={prestamo.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{prestamo.usuario}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {prestamo.equipo?.nombre || '—'} - {prestamo.equipo?.modelo || ''}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatDate(prestamo.fechaInicio)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatDate(prestamo.fechaFin)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {prestamo.estado === 'activo' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Activo
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          <Clock className="w-3 h-3 mr-1" />
                          Devuelto
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {prestamo.estado === 'activo' && (
                        <button
                          onClick={() => handleChangeEstado(prestamo.id, 'devuelto')}
                          className="text-green-600 hover:text-green-900 flex items-center space-x-1"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Devuelto</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LoansPage;