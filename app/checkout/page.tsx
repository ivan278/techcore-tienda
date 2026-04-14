"use client";

import { useCart } from "@/context/cart-context";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  // Estado para el formulario
  const [datos, setDatos] = useState({
    nombre: "",
    email: "",
    direccion: "",
    ciudad: "",
    tarjeta: "",
  });

  useEffect(() => {
    setIsClient(true);
    if (isClient && cart.length === 0) {
      router.push("/");
    }
  }, [isClient, cart, router]);

  const precioTotal = cart.reduce((acc, item) => acc + (item.precio * (item.cantidad || 1)), 0);

  const confirmarPedido = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Obtener inventario actual
    const storage = localStorage.getItem("techcore_inventario");
    if (!storage) return;

    let inventario = JSON.parse(storage);

    // 2. Descontar stock
    cart.forEach((itemEnCesta) => {
      inventario = inventario.map((p: any) => {
        if (p.id === itemEnCesta.id) {
          return { ...p, stock: Math.max(0, p.stock - (itemEnCesta.cantidad || 1)) };
        }
        return p;
      });
    });

    // 3. Guardar cambios y finalizar
    localStorage.setItem("techcore_inventario", JSON.stringify(inventario));
    alert("ORDEN PROCESADA: El stock ha sido actualizado en el sistema.");
    clearCart();
    router.push("/");
  };

  if (!isClient || cart.length === 0) return null;

  return (
    <main className="min-h-screen bg-white text-gray-900 pb-20">
      <div className="max-w-4xl mx-auto px-6 pt-12">
        
        <header className="mb-12">
          <Link href="/carrito" className="text-[10px] font-black text-gray-400 hover:text-blue-500 tracking-widest uppercase transition-colors">
            &larr; Volver a la cesta
          </Link>
          <h1 className="text-4xl font-black tracking-tighter italic uppercase mt-4">
            Finalizar_<span className="text-blue-500">Pedido</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* FORMULARIO */}
          <form onSubmit={confirmarPedido} className="space-y-8">
            <section>
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Información de Envío</h2>
              <div className="space-y-4">
                <input 
                  required
                  placeholder="Nombre Completo"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  onChange={(e) => setDatos({...datos, nombre: e.target.value})}
                />
                <input 
                  required
                  type="email"
                  placeholder="Correo Electrónico"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  onChange={(e) => setDatos({...datos, email: e.target.value})}
                />
                <input 
                  required
                  placeholder="Dirección de Entrega"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  onChange={(e) => setDatos({...datos, direccion: e.target.value})}
                />
              </div>
            </section>

            <section>
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Detalles de Pago</h2>
              <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                <input 
                  required
                  placeholder="Número de Tarjeta (16 dígitos)"
                  className="w-full bg-white border border-gray-100 rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all mb-4"
                  onChange={(e) => setDatos({...datos, tarjeta: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="MM/YY" className="bg-white border border-gray-100 rounded-xl px-5 py-4 text-sm outline-none" />
                  <input placeholder="CVC" className="bg-white border border-gray-100 rounded-xl px-5 py-4 text-sm outline-none" />
                </div>
              </div>
            </section>

            <button 
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-6 rounded-[2rem] font-black text-xs tracking-[0.3em] transition-all shadow-xl shadow-blue-500/20"
            >
              CONFIRMAR PAGO PRODUCTO
            </button>
          </form>

          {/* RESUMEN LATERAL */}
          <aside>
            <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white sticky top-28">
              <h3 className="text-[10px] font-black tracking-[0.3em] text-blue-500 mb-8 uppercase">Resumen de Cargo</h3>
              
              <div className="space-y-4 mb-8">
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between text-[11px] border-b border-gray-800 pb-2">
                    <span className="text-gray-400">{item.cantidad || 1}x {item.nombre}</span>
                    <span className="font-mono">${(item.precio * (item.cantidad || 1)).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase tracking-widest">Total a Pagar</span>
                <span className="text-3xl font-black text-white">
                  <span className="text-blue-500 mr-1">$</span>{precioTotal.toLocaleString()}
                </span>
              </div>

              <div className="mt-12 p-4 border border-dashed border-gray-700 rounded-2xl">
                <p className="text-[9px] text-gray-500 leading-relaxed uppercase tracking-tighter">
                  Al hacer clic en confirmar, el sistema TechCore procesará la transacción y actualizará las existencias del inventario local de forma inmediata.
                </p>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}