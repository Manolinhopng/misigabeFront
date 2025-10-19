// src/pages/ReportsPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Download, BarChart3, Monitor, Building } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { useAuth } from '@hooks/useAuth';
import api from '@services/api';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const ReportsPage = () => {
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [prestamosPorMes, setPrestamosPorMes] = useState([]);
  const [equiposMasUsados, setEquiposMasUsados] = useState([]);
  const [salasMasReservadas, setSalasMasReservadas] = useState([]);

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      // Simulamos datos. En producción, obtén estos datos de tu backend.
      // Si tu backend no los proporciona, deberás crear endpoints como:
      // GET /api/reportes/prestamos-por-mes
      // GET /api/reportes/equipos-mas-usados
      // etc.

      // Datos simulados (reemplaza con llamadas reales a tu API)
      const prestamosData = [
        { mes: 'Ene', total: 24 },
        { mes: 'Feb', total: 30 },
        { mes: 'Mar', total: 45 },
        { mes: 'Abr', total: 38 },
        { mes: 'May', total: 52 },
        { mes: 'Jun', total: 60 }
      ];

      const equiposData = [
        { nombre: 'Laptop HP', usos: 42 },
        { nombre: 'Proyector Epson', usos: 35 },
        { nombre: 'Cámara Canon', usos: 28 },
        { nombre: 'Micrófono Shure', usos: 22 },
        { nombre: 'Tablet Samsung', usos: 18 }
      ];

      const salasData = [
        { nombre: 'Sala A', reservas: 25 },
        { nombre: 'Sala B', reservas: 18 },
        { nombre: 'Sala C', reservas: 15 },
        { nombre: 'Sala D', reservas: 12 },
        { nombre: 'Sala E', reservas: 8 }
      ];

      setPrestamosPorMes(prestamosData);
      setEquiposMasUsados(equiposData);
      setSalasMasReservadas(salasData);
    } catch (error) {
      console.error('Error al cargar reportes:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleExportExcel = async () => {
    try {
      const blob = await api.exportToExcel(token);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'reporte_mediateca.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error al exportar:', error);
      alert('Error al generar el reporte en Excel');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Cargando reportes...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Reportes y Estadísticas</h1>
        <button
          onClick={handleExportExcel}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Download className="w-5 h-5" />
          <span>Exportar a Excel</span>
        </button>
      </div>

      {/* Gráfico: Préstamos por mes */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <div className="flex items-center mb-4">
          <BarChart3 className="w-5 h-5 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-800">Préstamos por Mes (Últimos 6 meses)</h2>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={prestamosPorMes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="mes" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="total"
                name="Préstamos"
                stroke="#3b82f6"
                strokeWidth={2}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráficos en fila: Equipos y Salas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Equipos más usados */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center mb-4">
            <Monitor className="w-5 h-5 text-green-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-800">Equipos Más Usados</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={equiposMasUsados}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="nombre" stroke="#6b7280" angle={-45} textAnchor="end" height={60} />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="usos" name="Usos" fill="#10b981">
                  {equiposMasUsados.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Salas más reservadas */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center mb-4">
            <Building className="w-5 h-5 text-purple-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-800">Salas Más Reservadas</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={salasMasReservadas}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="reservas"
                  nameKey="nombre"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {salasMasReservadas.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} reservas`, '']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;