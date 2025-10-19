// src/pages/RoomsPages.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Plus, CheckCircle, Clock, Users } from 'lucide-react';
import { useAuth } from '@hooks/useAuth';
import api from '@services/api';


const RoomsPages = () => {
  const { token } = useAuth();
  const [reservas, setReservas] = useState([]);
  const [salas, setSalas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    usuario: '',
    salaId: '',
    fechaInicio: '',
    horaInicio: '',
    fechaFin: '',
    horaFin: '',
    proposito: ''
  });

  // ✅ Cargar datos con useCallback
  const loadData = useCallback(async () => {
    if (!token) return;
    try {

        const [reservasData, salasData] = await Promise.all([
        fetch(`${api.API_URL}/reservas`, { headers: { 'Authorization': `Bearer ${token}` } }).then(r => r.json()),
        fetch(`${api.API_URL}/salas`, { headers: { 'Authorization': `Bearer ${token}` } }).then(r => r.json())
      ]);
      setReservas(reservasData);
      setSalas(salasData.filter(sala => sala.estado === 'disponible'));
    } catch (error) {
      console.error('Error al cargar salas o reservas:', error);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const inicio = `${formData.fechaInicio}T${formData.horaInicio}`;
      const fin = `${formData.fechaFin}T${formData.horaFin}`;

      // ⚠️ Ajusta el cuerpo según tu API
      await fetch(`${api.API_URL}/reservas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          usuario: formData.usuario,
          salaId: formData.salaId,
          fechaInicio: inicio,
          fechaFin: fin,
          proposito: formData.proposito,
          estado: 'activa'
        })
      });

      await loadData();
      resetForm();
    } catch (error) {
      console.error('Error al crear reserva:', error);
    }
  };

  const handleCompletar = async (id) => {
    try {
      await fetch(`${api.API_URL}/reservas/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ estado: 'completada' })
      });
      await loadData();
    } catch (error) {
      console.error('Error al completar reserva:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      usuario: '',
      salaId: '',
      fechaInicio: '',
      horaInicio: '',
      fechaFin: '',
      horaFin: '',
      proposito: 'estudio'
    });
    setShowForm(false);
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Gestión de Salas</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>{showForm ? 'Cancelar' : 'Nueva Reserva'}</span>
        </button>
      </div>

      {/* Formulario */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md p-6 border">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Reservar Sala</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Usuario</label>
              <input
                type="text"
                value={formData.usuario}
                onChange={(e) => setFormData({ ...formData, usuario: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Nombre del solicitante"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sala</label>
              <select
                value={formData.salaId}
                onChange={(e) => setFormData({ ...formData, salaId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Seleccionar sala disponible</option>
                {salas.map((sala) => (
                  <option key={sala.id} value={sala.id}>
                    {sala.nombre} (Capacidad: {sala.capacidad})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha y Hora Inicio</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={formData.fechaInicio}
                  onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <input
                  type="time"
                  value={formData.horaInicio}
                  onChange={(e) => setFormData({ ...formData, horaInicio: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha y Hora Fin</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={formData.fechaFin}
                  onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
                <input
                  type="time"
                  value={formData.horaFin}
                  onChange={(e) => setFormData({ ...formData, horaFin: e.target.value })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Propósito</label>
              <select
                value={formData.proposito}
                onChange={(e) => setFormData({ ...formData, proposito: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              >
                <option value="estudio">Estudio grupal</option>
                <option value="presentacion">Presentación</option>
                <option value="reunion">Reunión</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div className="md:col-span-2 flex space-x-4">
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Reservar Sala</span>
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

      {/* Tabla de reservas */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sala</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inicio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fin</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Propósito</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reservas.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                    No hay reservas registradas
                  </td>
                </tr>
              ) : (
                reservas.map((reserva) => (
                  <tr key={reserva.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{reserva.usuario}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reserva.sala?.nombre || '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatDateTime(reserva.fechaInicio)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatDateTime(reserva.fechaFin)}</td>
                    <td className="px-6 py-4 whitespace-nowrap capitalize">
                      {reserva.proposito || '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reserva.estado === 'activa' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <Clock className="w-3 h-3 mr-1" />
                          Activa
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completada
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {reserva.estado === 'activa' && (
                        <button
                          onClick={() => handleCompletar(reserva.id)}
                          className="text-blue-600 hover:text-blue-900 flex items-center space-x-1 text-sm"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Completar</span>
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

export default RoomsPages;