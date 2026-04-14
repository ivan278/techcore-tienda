"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { useRouter, useSearchParams } from "next/navigation";

export default function Navbar() {
  const { cartCount } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const valorActual = searchParams.get("search") || "";

  // Sincroniza la búsqueda con la URL para que funcione el filtrado en la Home
  const manejarEscritura = (texto: string) => {
    const params = new URLSearchParams(searchParams);
    if (texto) {
      params.set("search", texto);
    } else {
      params.delete("search");
    }
    // Si no estamos en la home, nos redirige a ella para mostrar resultados
    router.replace(`/?${params.toString()}`);
  };

  return (
    <nav className="bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-50 w-full shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        
        {/* LOGO: Enlace a la Home */}
        <Link href="/" className="text-2xl font-black italic tracking-tighter text-gray-900 hover:opacity-80 transition-opacity">
          TECH<span className="text-blue-600 font-light">CORE</span>
        </Link>

        {/* BUSCADOR */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <input 
              type="text" 
              value={valorActual}
              onChange={(e) => manejarEscritura(e.target.value)}
              placeholder="¿Qué pieza necesitas hoy?..."
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-2.5 text-sm text-gray-900 focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all"
            />
            <span className="absolute right-4 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>

        {/* ACCIONES */}
        <div className="flex items-center gap-6">
          
          {/* ENLACE AL ADMIN */}
          <Link 
            href="/admin" 
            className="hidden sm:block text-[10px] font-black text-gray-400 hover:text-blue-600 tracking-[0.2em] transition-colors uppercase"
          >
            SISTEMA_ADMIN
          </Link>
          
          {/* ENLACE AL CARRITO / CESTA */}
          <Link href="/carrito" className="relative group p-2 hover:bg-gray-50 rounded-xl transition-colors">
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg shadow-blue-200 animate-in fade-in zoom-in">
                {cartCount}
              </span>
            )}
          </Link>
          
          {/* PERFIL (Estético) */}
          <div className="w-10 h-10 bg-gray-900 rounded-2xl border-2 border-blue-600 flex items-center justify-center text-white text-[10px] font-black shadow-xl shadow-gray-200">
            TC
          </div>
        </div>
      </div>
    </nav>
  );
}