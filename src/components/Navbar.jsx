import React from 'react';
import { ThemeController } from './ThemeController'; // <--- Importamos

export const Navbar = () => {
  return (
    <div className="navbar bg-base-100/90 backdrop-blur-md fixed top-0 z-50 shadow-sm transition-colors duration-300">
      <div className="flex-1">
        <a href="#inicio" className="btn btn-ghost text-xl font-bold tracking-tight">
            Dev<span className="text-primary">Portfolio</span>
        </a>
      </div>
      
      <div className="flex-none gap-2">
        {/* Menú Desktop */}
        <ul className="menu menu-horizontal px-1 font-medium hidden sm:flex">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#experiencia">Experiencia</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
        </ul>

        {/* Separador vertical sutil */}
        <div className="w-px h-6 bg-base-300 mx-2 hidden sm:block"></div>

        {/* Switch de Tema */}
        <ThemeController />
      </div>
    </div>
  );
};