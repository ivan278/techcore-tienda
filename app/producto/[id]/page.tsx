"use client";

import { productos as productosIniciales } from "@/data/productos";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";

export default function ProductoDetalle() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const [producto, setProducto] = useState<any>(null);
  const [relacionados, setRelacionados] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  
  const [cantidad, setCantidad] = useState(1);
  const [fotoActiva, setFotoActiva] = useState(0);

  useEffect(() => {
    const datosGuardados = localStorage.getItem("techcore_inventario");
    const inventario = datosGuardados ? JSON.parse(datosGuardados) : productosIniciales;
    const encontrado = inventario.find((p: any) => p.id === Number(id));
    
    if (encontrado) {
      setProducto(encontrado);
      const sugerencias = inventario
        .filter((p: any) => p.categoria === encontrado.categoria && p.id !== encontrado.id)
        .slice(0, 3);
      setRelacionados(sugerencias);
    }
    setCargando(false);
  }, [id]);

  if (cargando) return <div className="p-20 text-center font-mono text-gray-900 bg-white min-h-screen">CARGANDO_SISTEMA...</div>;
  if (!producto) return <div className="p-20 text-center text-gray-900 bg-white min-h-screen">Producto no encontrado.</div>;

  const galeria = [producto.imagen, producto.imagen, producto.imagen];

  const manejarAñadirACesta = () => {
    for (let i = 0; i < cantidad; i++) {
      addToCart(producto);
    }
    alert(`Se han añadido ${cantidad} unidades a la cesta.`);
    setCantidad(1);
  };

  return (
    <main className="min-h-screen bg-white pb-20 text-gray-900">
      <div className="max-w-6xl mx-auto px-6 pt-12">
        
        <button onClick={() => router.back()} className="mb-8 text-[10px] font-black text-gray-400 hover:text-blue-600 tracking-[0.2em] uppercase">
          &larr; Volver
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          {/* GALERÍA */}
          <div className="space-y-6">
            <div className="bg-[#fcfcfd] rounded-[2.5rem] border border-gray-100 aspect-square relative overflow-hidden flex items-center justify-center">
              <Image src={galeria[fotoActiva]} alt={producto.nombre} fill className="object-contain p-12" />
            </div>
            <div className="flex gap-4 justify-center">
              {galeria.map((img, index) => (
                <button 
                  key={index}
                  onClick={() => setFotoActiva(index)}
                  className={`w-20 h-20 rounded-2xl border-2 transition-all ${fotoActiva === index ? 'border-blue-600 scale-105' : 'border-transparent opacity-40'}`}
                >
                  <Image src={img} alt="thumb" width={80} height={80} className="object-contain p-2" />
                </button>
              ))}
            </div>
          </div>

          {/* INFO COMPRA */}
          <div className="flex flex-col pt-4">
            <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em] mb-4">{producto.categoria}</span>
            <h1 className="text-5xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tighter">{producto.nombre}</h1>
            <p className="text-3xl font-light text-gray-900 mb-10">${producto.precio.toLocaleString()}</p>

            <div className="space-y-10">
              <p className="text-gray-600 leading-relaxed text-sm italic border-l-2 border-gray-100 pl-6">"{producto.descripcion}"</p>

              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Cantidad</span>
                <div className="flex items-center gap-6">
                  <div className="flex items-center border-2 border-gray-100 rounded-2xl p-1 bg-gray-50 overflow-hidden">
                    <button onClick={() => setCantidad(prev => Math.max(1, prev - 1))} className="w-12 h-12 flex items-center justify-center font-bold text-xl text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-all shadow-md">-</button>
                    <span className="w-12 text-center font-black text-sm text-gray-900">{cantidad}</span>
                    <button onClick={() => setCantidad(prev => Math.min(producto.stock, prev + 1))} className="w-12 h-12 flex items-center justify-center font-bold text-xl text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-all shadow-md">+</button>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Stock: {producto.stock}</span>
                </div>
              </div>

              <button 
                onClick={manejarAñadirACesta}
                disabled={producto.stock === 0}
                className="w-full py-6 bg-gray-900 text-white rounded-[2rem] font-black text-xs tracking-[0.2em] hover:bg-blue-600 transition-all shadow-xl disabled:bg-gray-100"
              >
                {producto.stock > 0 ? 'AÑADIR A LA CESTA' : 'SIN EXISTENCIAS'}
              </button>
            </div>
          </div>
        </div>

        {/* RELACIONADOS */}
        {relacionados.length > 0 && (
          <section className="border-t border-gray-100 pt-20">
            <h2 className="text-3xl font-black tracking-tighter mb-10 text-gray-900 uppercase">PRODUCTOS_RELACIONADOS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
              {relacionados.map((item) => (
                <Link key={item.id} href={`/producto/${item.id}`} className="group block">
                  <div className="aspect-square bg-[#fcfcfd] rounded-[2.5rem] border border-gray-50 mb-6 overflow-hidden relative shadow-sm">
                    <Image src={item.imagen} alt={item.nombre} fill className="object-contain p-8 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">{item.nombre}</h3>
                  <p className="text-sm text-gray-500 font-medium mt-1">${item.precio.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}