// src/components/TopNavbar.jsx
import React from 'react';
import { BookOpen, User } from 'lucide-react';

const TopNavbar = () => {
  // Opcional: podrías mostrar el email del usuario usando useAuth()
  return (
    <header className="bg-white shadow-sm z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <BookOpen className="text-blue-600 mr-2" size={28} />
            <h1 className="text-xl font-bold text-gray-800 hidden md:block">Sistema Integral de Gestión de la Mediateca</h1>
            <h1 className="text-xl font-bold text-gray-800 md:hidden">SIGABE</h1>
          </div>

          {/* Usuario / Acciones */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center text-gray-700">
              <User size={20} className="mr-2" />
              <span>Usuario</span>
            </div>
            {/* Aquí podrías agregar notificaciones, avatar, etc. */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;