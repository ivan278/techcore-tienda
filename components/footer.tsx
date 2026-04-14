"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-auto w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-black italic tracking-tighter text-gray-900">
              TECH<span className="text-blue-600 font-light">CORE</span>
            </h2>
            <p className="mt-4 text-sm text-gray-500 leading-relaxed">
              Distribuidora líder en refacciones técnicas de alta precisión. Calidad verificada por expertos.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 font-mono">Navegación</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-700">
              <li><Link href="/" className="hover:text-blue-600 transition-colors">Catálogo General</Link></li>
              <li><Link href="/admin" className="hover:text-blue-600 transition-colors">Consola Admin</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Garantía Tech</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 font-mono">Sistema</h4>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-gray-600 uppercase">Servidores_Activos</span>
            </div>
            <p className="text-[10px] text-gray-400 font-mono italic leading-tight">
              DATABASE_STATUS: LOCAL_STORAGE_PERSISTENCE
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 font-mono">Contacto</h4>
            <p className="text-sm font-black text-gray-900 mb-1">soporte@techcore.com</p>
            <p className="text-xs text-gray-500">Lunes a Viernes: 9:00 - 18:00</p>
          </div>
        </div>

        <div className="border-t border-gray-50 pt-8 flex justify-between items-center">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            © 2026 TechCore Systems | Hardware Division
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400 hover:text-blue-600 transition-all cursor-pointer">FB</div>
            <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400 hover:text-blue-600 transition-all cursor-pointer">IG</div>
          </div>
        </div>
      </div>
    </footer>
  );
}