"use client";

import { productos as productosIniciales } from "@/data/productos";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

// 1. Definimos la forma del producto para que TypeScript sepa qué es
interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  imagen: string;
  descripcion: string;
  marca: string;
  modelo: string;
}

export default function Home() {
  // 2. Le decimos a useState que manejará un arreglo de Productos: <Producto[]>
  const [listaProductos, setListaProductos] = useState<Producto[]>([]);
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  
  const searchParams = useSearchParams();
  const queryBusqueda = searchParams.get("search")?.toLowerCase() || "";

  useEffect(() => {
    const datosGuardados = localStorage.getItem("techcore_inventario");
    if (datosGuardados) {
      setListaProductos(JSON.parse(datosGuardados));
    } else {
      setListaProductos(productosIniciales as Producto[]);    }
  }, []);

  // 3. Ahora esto no dará error porque TypeScript ya conoce la estructura
  const categorias = ["Todos", ...new Set(listaProductos.map(p => p.categoria))];

  const productosFiltrados = listaProductos.filter((prod) => {
    const coincideCategoria = categoriaActiva === "Todos" || prod.categoria === categoriaActiva;
    const coincideBusqueda = 
      prod.nombre.toLowerCase().includes(queryBusqueda) || 
      prod.descripcion.toLowerCase().includes(queryBusqueda);
    
    return coincideCategoria && coincideBusqueda;
  });

  return (
    <main className="min-h-screen bg-white p-4 sm:p-8 text-gray-900">
      <div className="max-w-[1400px] mx-auto">
        
        <header className="mb-10 pl-4">
          <h1 className="text-4xl font-black italic tracking-tighter text-gray-900 uppercase">
            Catálogo_<span className="text-blue-600 font-light">Sistemas</span>
          </h1>
        </header>

        <div className="flex flex-col md:flex-row gap-8">
          {/* SIDEBAR */}
          <aside className="md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-[2rem] border border-gray-100 sticky top-24 shadow-sm">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 pl-2">Categorías</h3>
              <nav className="flex flex-col gap-2">
                {categorias.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoriaActiva(cat)}
                    className={`text-left px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
                      categoriaActiva === cat 
                      ? "bg-blue-600 text-white shadow-xl shadow-blue-100" 
                      : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* GRID */}
          <div className="flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {productosFiltrados.map((prod) => (
                <div key={prod.id} className="group bg-white border border-gray-100 p-4 rounded-[2rem] hover:shadow-2xl transition-all duration-500 flex flex-col">
                  <div className="aspect-square bg-[#fcfcfd] rounded-[1.5rem] mb-5 overflow-hidden relative">
                    <Image src={prod.imagen} alt={prod.nombre} fill className="object-contain p-6 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="px-2 pb-2 flex-1 flex flex-col">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{prod.categoria}</span>
                    <h2 className="text-lg font-bold text-gray-900 leading-tight mb-4">{prod.nombre}</h2>
                    <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
                      <span className="text-xl font-black text-gray-900">${prod.precio.toLocaleString()}</span>
                      <Link href={`/producto/${prod.id}`} className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-600 transition-all">
                        Ver Detalles
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}