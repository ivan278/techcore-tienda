"use client";

import { productos as productosIniciales } from "@/data/productos";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function AdminPage() {
  // Estado principal de la lista de productos
const [listaProductos, setListaProductos] = useState<any[]>([]);  
  // Estados para el control de la interfaz (UI)
  const [mostrarForm, setMostrarForm] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  
  // Estado para los campos del formulario
  const [productoForm, setProductoForm] = useState({ 
    id: 0, 
    nombre: "", 
    categoria: "Baterías", 
    precio: 0, 
    stock: 0 
  });

  // --- LÓGICA DE PERSISTENCIA (LocalStorage) ---

  // 1. Al cargar la página por primera vez
  useEffect(() => {
    const datosGuardados = localStorage.getItem("techcore_inventario");
    if (datosGuardados) {
      // Si hay datos en el navegador, los cargamos
      setListaProductos(JSON.parse(datosGuardados));
    } else {
      // Si es la primera vez, usamos los del archivo productos.ts
      setListaProductos(productosIniciales);
    }
  }, []);

  // 2. Cada vez que la lista cambie, guardamos en el navegador
  useEffect(() => {
    if (listaProductos.length > 0) {
      localStorage.setItem("techcore_inventario", JSON.stringify(listaProductos));
    }
  }, [listaProductos]);

  // --- FUNCIONES DE CONTROL ---

  const eliminarProducto = (id: number) => {
    if (confirm("¿Seguro que quieres eliminar esta pieza del sistema?")) {
      setListaProductos(listaProductos.filter(p => p.id !== id));
    }
  };

  const prepararEdicion = (producto: any) => {
    setProductoForm({
      id: producto.id,
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      stock: producto.stock,
    });
    setModoEdicion(true);
    setMostrarForm(true);
  };

  const cerrarFormulario = () => {
    setMostrarForm(false);
    setModoEdicion(false);
    setProductoForm({ id: 0, nombre: "", categoria: "Baterías", precio: 0, stock: 0 });
  };

  const manejarSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (modoEdicion) {
      // Lógica de Actualización (UPDATE)
      const listaActualizada = listaProductos.map(p => 
        p.id === productoForm.id 
          ? { ...p, nombre: productoForm.nombre, precio: Number(productoForm.precio), categoria: productoForm.categoria, stock: Number(productoForm.stock) }
          : p
      );
      setListaProductos(listaActualizada);
    } else {
      // Lógica de Creación (CREATE)
      const productoNuevo = {
        id: Date.now(),
        nombre: productoForm.nombre,
        precio: Number(productoForm.precio),
        categoria: productoForm.categoria,
        stock: Number(productoForm.stock),
        marca: "Genérica",
        modelo: "Varios",
        descripcion: "Refacción agregada manualmente.",
        imagen: "/img/bateria-dell.jpg" // Imagen por defecto
      };
      setListaProductos([productoNuevo, ...listaProductos]);
    }

    cerrarFormulario();
  };

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-8 font-mono">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <header className="flex justify-between items-center mb-8 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-white">
              TECHCORE<span className="text-blue-500 font-light">_CONTROL_PANEL</span>
            </h1>
            <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest italic">
              Status: Database_Local_Persist_Active
            </p>
          </div>
          <button 
            onClick={mostrarForm ? cerrarFormulario : () => setMostrarForm(true)}
            className={`${mostrarForm ? "bg-red-600 hover:bg-red-500" : "bg-blue-600 hover:bg-blue-500"} text-white text-[10px] font-black py-2 px-6 rounded-md transition-all tracking-widest`}
          >
            {mostrarForm ? "CANCELAR_OPERACIÓN" : "+ AGREGAR_REFACCIÓN"}
          </button>
        </header>

        {/* FORMULARIO DINÁMICO */}
        {mostrarForm && (
          <div className={`p-6 rounded-xl border mb-8 shadow-2xl transition-all duration-300 ${modoEdicion ? 'bg-indigo-900/20 border-indigo-500/50 shadow-indigo-900/20' : 'bg-gray-800 border-blue-500/30 shadow-blue-900/20'}`}>
            <h2 className={`text-xs font-bold mb-6 border-b border-gray-700 pb-2 ${modoEdicion ? 'text-indigo-400' : 'text-blue-400'}`}>
              {modoEdicion ? '>>_MODIFICANDO_REGISTRO' : '>>_NUEVA_ENTRADA_DE_INVENTARIO'}
            </h2>
            
            <form onSubmit={manejarSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Nombre</label>
                <input required type="text" value={productoForm.nombre} onChange={(e) => setProductoForm({...productoForm, nombre: e.target.value})} className="bg-gray-950 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none" placeholder="Ej: Pantalla OLED..." />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Categoría</label>
                <select value={productoForm.categoria} onChange={(e) => setProductoForm({...productoForm, categoria: e.target.value})} className="bg-gray-950 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none">
                  <option value="Baterías">Baterías</option>
                  <option value="Pantallas">Pantallas</option>
                  <option value="Teclados">Teclados</option>
                  <option value="Accesorios">Accesorios</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Precio ($)</label>
                <input required type="number" min="0" value={productoForm.precio} onChange={(e) => setProductoForm({...productoForm, precio: Number(e.target.value)})} className="bg-gray-950 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Stock</label>
                <div className="flex gap-2">
                  <input required type="number" min="0" value={productoForm.stock} onChange={(e) => setProductoForm({...productoForm, stock: Number(e.target.value)})} className="bg-gray-950 border border-gray-700 rounded px-3 py-2 text-sm text-white focus:border-blue-500 outline-none w-full" />
                  <button type="submit" className={`${modoEdicion ? 'bg-indigo-600 hover:bg-indigo-500' : 'bg-green-600 hover:bg-green-500'} text-white font-black px-6 rounded text-[10px] transition-colors`}>
                    {modoEdicion ? 'ACTUALIZAR' : 'GUARDAR'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* TABLA DE INVENTARIO */}
        <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 shadow-2xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-700/50 text-gray-400 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-6 py-4">Refacción</th>
                <th className="px-6 py-4">Categoría</th>
                <th className="px-6 py-4">Precio</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Comandos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {listaProductos.map((prod) => (
                <tr key={prod.id} className="hover:bg-gray-700/30 transition-colors group">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-900 rounded border border-gray-700 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                      <Image src={prod.imagen} alt={prod.nombre} fill className="object-contain p-1" />
                    </div>
                    <span className="font-bold text-gray-200">{prod.nombre}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{prod.categoria}</td>
                  <td className="px-6 py-4 text-blue-400 font-bold">${prod.precio.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-black ${prod.stock < 5 ? 'bg-red-900/50 text-red-400 border border-red-500/50' : 'bg-green-900/50 text-green-400 border border-green-500/50'}`}>
                      {prod.stock} UNIDADES
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-4">
                    <button 
                      onClick={() => prepararEdicion(prod)} 
                      className="text-indigo-400 hover:text-indigo-200 font-bold transition-colors text-xs"
                    >
                      EDITAR
                    </button>
                    <button 
                      onClick={() => eliminarProducto(prod.id)} 
                      className="text-gray-600 hover:text-red-500 font-bold transition-colors text-xs"
                    >
                      BORRAR
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-between items-center">
          <Link href="/" className="text-[10px] text-gray-500 hover:text-blue-500 transition-colors uppercase tracking-[0.2em]">
            &larr; VOLVER_AL_FRONTEND_PÚBLICO
          </Link>
          <p className="text-[10px] text-gray-700 uppercase">TechCore Systems © 2024</p>
        </div>
      </div>
    </main>
  );
}