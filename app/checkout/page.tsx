// app/checkout/page.tsx
"use client";

import { useCart } from "@/context/cart-context";

export default function CheckoutPage() {
  const { cart, cartCount } = useCart();
  const subtotal = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const envio = subtotal > 2000 ? 0 : 150;
  const total = subtotal + envio;

  return (
    <main className="p-4 sm:p-12 bg-white min-h-screen text-gray-800">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black mb-10 tracking-tight">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Formulario de Datos */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold border-b pb-2 text-blue-600">Información de Envío</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-bold uppercase text-gray-400">Nombre Completo</label>
                <input type="text" className="w-full border-b border-gray-200 py-2 focus:border-blue-600 outline-none transition-colors" placeholder="Juan Pérez" />
              </div>
              
              <div className="col-span-2 sm:col-span-1">
                <label className="text-xs font-bold uppercase text-gray-400">Correo Electrónico</label>
                <input type="email" className="w-full border-b border-gray-200 py-2 focus:border-blue-600 outline-none transition-colors" placeholder="juan@ejemplo.com" />
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label className="text-xs font-bold uppercase text-gray-400">Teléfono</label>
                <input type="tel" className="w-full border-b border-gray-200 py-2 focus:border-blue-600 outline-none transition-colors" placeholder="55 1234 5678" />
              </div>

              <div className="col-span-2">
                <label className="text-xs font-bold uppercase text-gray-400">Dirección Completa</label>
                <input type="text" className="w-full border-b border-gray-200 py-2 focus:border-blue-600 outline-none transition-colors" placeholder="Calle, número, colonia..." />
              </div>

              <div className="col-span-1">
                <label className="text-xs font-bold uppercase text-gray-400">Código Postal</label>
                <input type="text" className="w-full border-b border-gray-200 py-2 focus:border-blue-600 outline-none transition-colors" placeholder="01234" />
              </div>

              <div className="col-span-1">
                <label className="text-xs font-bold uppercase text-gray-400">Ciudad</label>
                <input type="text" className="w-full border-b border-gray-200 py-2 focus:border-blue-600 outline-none transition-colors" placeholder="CDMX" />
              </div>
            </div>
          </section>

          {/* Resumen Lateral */}
          <section className="bg-gray-50 p-8 rounded-3xl h-fit">
            <h2 className="text-xl font-bold mb-6">Resumen del Pedido</h2>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-500">{item.cantidad}x {item.nombre}</span>
                  <span className="font-bold">${(item.precio * item.cantidad).toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Envío</span>
                <span>${envio}</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4 text-blue-600">
                <span>Total</span>
                <span>${total.toLocaleString()} MXN</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white mt-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all">
              Confirmar y Pagar
            </button>
          </section>

        </div>
      </div>
    </main>
  );
}