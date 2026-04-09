// components/navbar.tsx
"use client";

import Link from 'next/link';
import { useCart } from "@/context/cart-context";

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo - Estilo minimalista tecnológico */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black tracking-tighter text-blue-600">
              TECH<span className="text-gray-900">CORE</span>
            </Link>
          </div>

          {/* Menú Central - Categorías (Oculto en móvil) */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
              Inicio
            </Link>
            <Link href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
              Telefonía
            </Link>
            <Link href="#" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
              Computación
            </Link>
          </div>

          {/* Iconos Derecha: Búsqueda y Carrito */}
          <div className="flex items-center space-x-5">
            {/* Botón de búsqueda (Visual) */}
            <button className="text-gray-400 hover:text-blue-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Icono del Carrito con Contador Dinámico */}
            <Link href="/carrito" className="text-gray-400 hover:text-blue-600 transition-colors relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-in fade-in zoom-in duration-300">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Perfil de Usuario (Visual por ahora) */}
            <button className="hidden sm:block text-gray-400 hover:text-blue-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}