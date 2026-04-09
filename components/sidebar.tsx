// components/sidebar.tsx
export default function Sidebar() {
  const categorias = [
    { nombre: 'Telefonía', sub: ['Baterías', 'Displays', 'Cargadores', 'Flexores'] },
    { nombre: 'Computación', sub: ['Baterías Laptop', 'Teclados', 'Cargadores', 'Almacenamiento'] },
    { nombre: 'Accesorios', sub: ['Fundas', 'Micas', 'Cables USB'] },
  ];

  return (
    <aside className="w-64 hidden lg:block pr-8">
      <div className="sticky top-24">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
          Filtrar por Categoría
        </h2>
        
        <nav className="space-y-8">
          {categorias.map((cat) => (
            <div key={cat.nombre}>
              <h3 className="text-sm font-bold text-gray-900 mb-3">{cat.nombre}</h3>
              <ul className="space-y-2">
                {cat.sub.map((sub) => (
                  <li key={sub}>
                    <button className="text-sm text-gray-500 hover:text-blue-600 hover:translate-x-1 transition-all flex items-center group">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2 group-hover:bg-blue-600 transition-colors"></span>
                      {sub}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-10 pt-10 border-t border-gray-100">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Precio
          </h2>
          <div className="space-y-2">
            <label className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-blue-600">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 mr-2" />
              Menos de $500
            </label>
            <label className="flex items-center text-sm text-gray-600 cursor-pointer hover:text-blue-600">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 mr-2" />
              $500 - $2,000
            </label>
          </div>
        </div>
      </div>
    </aside>
  );
}