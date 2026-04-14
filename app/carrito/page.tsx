"use client";

import { useCart } from "@/context/cart-context";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CarritoPage() {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Cálculo de total: Precio x Cantidad
  const total = cart.reduce((acc, item) => acc + (item.precio * (item.cantidad || 1)), 0);

  if (!isClient) return null;

  return (
    <main className="min-h-screen bg-white text-gray-900 pb-20">
      <div className="max-w-5xl mx-auto px-6 pt-12">
        
        <header className="flex justify-between items-end mb-12 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tighter italic uppercase">
              Tu_<span className="text-blue-500">Cesta</span>
            </h1>
            <p className="text-[10px] font-bold text-gray-400 mt-2 tracking-[0.2em] uppercase">
              Gestión de Suministros Seleccionados
            </p>
          </div>
          <Link href="/" className="text-[10px] font-black text-blue-500 hover:underline tracking-widest uppercase transition-all">
            + Añadir más piezas
          </Link>
        </header>

        {cart.length === 0 ? (
          <div className="py-32 text-center border-2 border-dashed border-gray-100 rounded-[3rem]">
            <p className="text-gray-400 font-bold italic mb-8 uppercase text-xs">La cesta de inventario está vacía.</p>
            <Link href="/" className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black text-[10px] tracking-[0.2em] hover:bg-blue-500 transition-all shadow-xl">
              VOLVER_AL_CATÁLOGO
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* LISTA DE ARTÍCULOS */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex items-center gap-6 p-6 bg-[#fcfcfd] rounded-[2rem] border border-gray-100 shadow-sm">
                  {/* Miniatura */}
                  <div className="w-20 h-20 relative bg-white rounded-xl border border-gray-50 p-2 flex-shrink-0">
                    <Image src={item.imagen} alt={item.nombre} fill className="object-contain" />
                  </div>
                  
                  {/* Detalles e Interactividad */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm uppercase tracking-tight leading-none mb-1">{item.nombre}</h3>
                    <p className="text-[9px] text-gray-400 font-bold uppercase mb-4 tracking-tighter">{item.marca} // Ref: {item.id}</p>
                    
                    {/* BOTONES + - EN AZUL 500 */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-gray-100 rounded-lg p-1 border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded-md font-bold hover:bg-blue-600 transition-colors shadow-sm"
                        >
                          -
                        </button>
                        <span className="w-10 text-center text-xs font-black text-gray-900">
                          {item.cantidad || 1}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded-md font-bold hover:bg-blue-600 transition-colors shadow-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Precio Individual x Cantidad */}
                  <div className="text-right">
                    <p className="font-black text-gray-900 text-sm mb-2">
                      ${(item.precio * (item.cantidad || 1)).toLocaleString()}
                    </p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-[9px] font-black text-gray-300 hover:text-red-500 transition-colors uppercase tracking-widest"
                    >
                      [ Quitar ]
                    </button>
                  </div>
                </div>
              ))}

              {/* Botón Vaciar con los colores que pediste */}
              <div className="pt-4 pl-4">
                <button 
                  onClick={clearCart}
                  className="text-[10px] font-black text-gray-600 hover:text-red-500 tracking-[0.2em] uppercase transition-colors"
                >
                  Vaciar toda la cesta
                </button>
              </div>
            </div>

            {/* CAJA DE RESUMEN (CÁLCULO AUTOMÁTICO) */}
            <aside className="lg:col-span-1">
              <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white sticky top-28 shadow-2xl border border-gray-800">
                <h2 className="text-[10px] font-black tracking-[0.3em] mb-10 text-blue-500 uppercase border-b border-gray-800 pb-4">
                  Caja_de_Resumen
                </h2>

                <div className="space-y-6 mb-10">
                  <div className="flex justify-between text-[11px] uppercase tracking-tighter">
                    <span className="text-gray-500 font-bold">Piezas Totales</span>
                    <span className="font-mono text-gray-300">
                      {cart.reduce((a, b) => a + (b.cantidad || 1), 0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] uppercase tracking-tighter">
                    <span className="text-gray-500 font-bold">Subtotal</span>
                    <span className="font-mono text-gray-300">${total.toLocaleString()}</span>
                  </div>
                  <div className="pt-6 border-t border-gray-800 flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Final</span>
                    <span className="text-3xl font-black text-blue-500">
                      <span className="text-white mr-1">$</span>{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Link 
                  href="/checkout" 
                  className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center py-5 rounded-2xl font-black text-[11px] tracking-[0.2em] transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  PROCEDER AL CHECKOUT &rarr;
                </Link>
              </div>
            </aside>

          </div>
        )}
      </div>
    </main>
  );
}