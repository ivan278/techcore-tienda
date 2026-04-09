// app/page.tsx
import Sidebar from "@/components/sidebar";
import Link from 'next/link';

export default function Home() {
  const productos = [
    { id: 1, nombre: "Batería Original Laptop Dell", precio: 850, categoria: "Computación" },
    { id: 2, nombre: "Teclado Mecánico RGB Switch Red", precio: 1200, categoria: "Accesorios" },
    { id: 3, nombre: "Display OLED iPhone 13 Pro", precio: 2500, categoria: "Refacciones Celular" },
    { id: 4, nombre: "Cargador Carga Rápida 65W", precio: 450, categoria: "Accesorios" },
  ];

  return (
    <main className="p-4 sm:p-8 bg-gray-50 min-h-screen text-gray-800 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Banner */}
        <section className="bg-blue-600 rounded-3xl p-8 sm:p-12 mb-12 shadow-lg flex flex-col md:flex-row items-center justify-between text-white overflow-hidden relative">
           <div className="z-10">
              <h1 className="text-4xl font-extrabold mb-2">TechCore Parts</h1>
              <p className="opacity-90">La pieza que te falta, está aquí.</p>
           </div>
        </section>

        {/* Contenedor de dos columnas */}
        <div className="flex flex-col lg:flex-row">
          
          {/* Menú Lateral */}
          <Sidebar />

        {/* Sección de Productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {productos.map((prod) => (
            /* ENVOLVEMOS TODO CON EL LINK */
            <Link href={`/producto/${prod.id}`} key={prod.id} className="group">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                
                {/* Contenedor de Foto */}
                <div className="w-full h-40 bg-gray-50 rounded-xl mb-4 flex items-center justify-center text-gray-300 font-bold group-hover:bg-blue-50 transition-colors">
                  FOTO
                </div>

                {/* Info del producto */}
                <span className="text-blue-600 text-[11px] font-bold uppercase tracking-wider">
                  {prod.categoria}
                </span>
                <h3 className="text-md font-bold mt-1 mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">
                  {prod.nombre}
                </h3>

                {/* Precio y Acción */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xl font-black text-gray-900">${prod.precio}</span>
                  <div className="bg-gray-900 text-white p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
                    </svg>
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>
          
        </div>

      </div>
    </main>
  );
}