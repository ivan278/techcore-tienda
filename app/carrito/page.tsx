// app/carrito/page.tsx
"use client";

import { useCart } from "@/context/cart-context";
import Link from "next/link";

export default function CarritoPage() {
  const { cart, cartCount, removeFromCart, updateQuantity } = useCart(); // Traemos las nuevas funciones

  const subtotal = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const envio = subtotal > 2000 ? 0 : 150;
  const total = subtotal + envio;

  if (cartCount === 0) {
    return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400 text-4xl">🛒</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tu carrito está vacío</h1>
        <p className="text-gray-500 mb-8 max-w-sm">Parece que aún no has decidido qué refacciones llevar hoy.</p>
        <Link href="/" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all">
          Explorar Catálogo
        </Link>
      </main>
    );
  }

  return (
    <main className="p-4 sm:p-12 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-10">Tu Carrito</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Lista de Productos */}
          <div className="lg:w-2/3 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 group">
                {/* Imagen */}
                <div className="w-24 h-24 bg-gray-50 rounded-xl flex-shrink-0 flex items-center justify-center text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                  Refacción
                </div>
                
                {/* Info */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.nombre}</h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
                  >
                    Eliminar producto
                  </button>
                </div>

                {/* Selector de Cantidad */}
                <div className="flex items-center border border-gray-100 rounded-full px-3 py-1 bg-gray-50">
                  <button 
                    onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                    className="px-2 text-xl text-gray-400 hover:text-blue-600"
                  >–</button>
                  <span className="mx-3 font-bold text-gray-800 w-4 text-center">{item.cantidad}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                    className="px-2 text-xl text-gray-400 hover:text-blue-600"
                  >+</button>
                </div>

                {/* Subtotal por Item */}
                <div className="text-right min-w-[120px]">
                  <p className="text-lg font-black text-gray-900">${(item.precio * item.cantidad).toLocaleString()} MXN</p>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen de Compra */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold mb-6 text-gray-900">Resumen de Compra</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Envío estimado</span>
                  <span className={envio === 0 ? "text-green-500 font-bold" : "text-gray-900 font-bold"}>
                    {envio === 0 ? "Gratis" : `$${envio}`}
                  </span>
                </div>
                {envio > 0 && (
                  <p className="text-[10px] text-blue-500 bg-blue-50 p-2 rounded-lg mt-2">
                    ¡Agrega ${(2000 - subtotal).toLocaleString()} más para obtener <b>envío gratis</b>!
                  </p>
                )}
                <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                  <span className="text-gray-900 font-bold">Total Final</span>
                  <div className="text-right">
                    <p className="text-2xl font-black text-blue-600 leading-none">${total.toLocaleString()}</p>
                    <p className="text-[10px] text-gray-400 uppercase mt-1">IVA Incluido</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                  <Link 
                    href="/checkout" 
                    className="w-full block text-center bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 hover:scale-[1.01] active:scale-95 transition-all">
                  Continuar al Pago
                  </Link>
                <Link href="/" className="block w-full text-center py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
                  Seguir comprando
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}