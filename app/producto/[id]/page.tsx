// app/producto/[id]/page.tsx
"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context"; 

export default function ProductoDetalle() {
  const [cantidad, setCantidad] = useState(1);
  const { addToCart } = useCart(); 

  const producto = {
    id: 1,
    nombre: "Batería Original Laptop Dell Inspiron 15",
    precio: 850,
    categoria: "Computación",
    descripcion: "Batería de polímero de litio de alta duración. Probada bajo estrictos estándares de calidad para asegurar la máxima compatibilidad y rendimiento con tu equipo Dell.",
    stock: 15,
    especificaciones: [
      { etiqueta: "Capacidad", valor: "42Wh" },
      { etiqueta: "Voltaje", valor: "11.4V" },
      { etiqueta: "Celdas", valor: "3 Celdas" },
      { etiqueta: "Garantía", valor: "6 meses" }
    ]
  };

  // Función para manejar el clic en el botón
  const manejarAñadir = () => {
    for (let i = 0; i < cantidad; i++) {
      addToCart(producto);
    }
    alert("¡Producto añadido al carrito!");
  };

  return (
    <main className="p-4 sm:p-12 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* Breadcrumbs */}
        <nav className="text-sm text-gray-400 mb-8">
          Catálogo / {producto.categoria} / <span className="text-gray-900 font-medium">{producto.nombre}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Columna Izquierda: Imágenes */}
          <div className="lg:w-1/2 space-y-4">
            <div className="aspect-square bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-center text-gray-400 font-bold">
              FOTO PRINCIPAL
            </div>
          </div>

          {/* Columna Derecha: Info */}
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2">
              {producto.categoria}
            </span>
            <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">
              {producto.nombre}
            </h1>
            
            <p className="text-3xl font-light text-gray-900 mb-6">${producto.precio} MXN</p>
            
            <p className="text-gray-500 leading-relaxed mb-8">
              {producto.descripcion}
            </p>

            {/* Especificaciones */}
            <div className="grid grid-cols-2 gap-y-4 mb-8 py-6 border-y border-gray-100">
              {producto.especificaciones.map((spec) => (
                <div key={spec.etiqueta}>
                  <p className="text-xs text-gray-400 uppercase font-bold">{spec.etiqueta}</p>
                  <p className="text-gray-800 font-medium">{spec.valor}</p>
                </div>
              ))}
            </div>

            {/* Acciones de Compra */}
            <div className="flex items-center gap-6 mt-auto">
              <div className="flex items-center border border-gray-200 rounded-full px-4 py-2 bg-gray-50">
                <button 
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  className="text-xl px-2 hover:text-blue-600 transition-colors"
                > - </button>
                <span className="mx-4 font-bold w-6 text-center">{cantidad}</span>
                <button 
                  onClick={() => setCantidad(cantidad + 1)}
                  className="text-xl px-2 hover:text-blue-600 transition-colors"
                > + </button>
              </div>
              
              <button 
                onClick={manejarAñadir}
                className="flex-1 bg-blue-600 text-white py-4 rounded-full font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Añadir al Carrito
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-6 flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              {producto.stock} unidades disponibles
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}