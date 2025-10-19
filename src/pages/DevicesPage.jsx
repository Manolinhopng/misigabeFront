// src/pages/DevicesPage.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '@hooks/useAuth';
import api from '@services/api';

const DevicesPage = () => {
  const { token } = useAuth();
  const [equipos, setEquipos] = useState([]);

  useEffect(() => {
    if (!token) return;
    const fetchEquipos = async () => {
      try {
        const data = await api.getEquipos(token);
        setEquipos(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEquipos();
  }, [token]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Gestión de Equipos</h1>
      <div className="space-y-2">
        {equipos.map(equipo => (
          <div key={equipo.id} className="p-4 bg-white rounded shadow">
            {equipo.nombre} - {equipo.modelo}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DevicesPage;