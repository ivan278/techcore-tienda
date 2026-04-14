export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  descripcion: string;
  imagen: string;
  stock: number;
}

export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Batería Original Dell Inspiron 15",
    precio: 850,
    categoria: "Baterías",
    descripcion: "Batería de alta duración compatible con serie Inspiron 5000.",
    imagen: "/img/bateria-dell.jpeg", 
    stock: 12
  },
  {
    id: 2,
    nombre: "Pantalla iPhone 13 OLED",
    precio: 2400,
    categoria: "Pantallas",
    descripcion: "Pantalla de repuesto calidad original con tecnología OLED.",
    imagen: "/img/pantalla-iphone.jpeg",
    stock: 5
  },
  {
    id: 3,
    nombre: "Teclado Mecánico para Laptop HP",
    precio: 450,
    categoria: "Teclados",
    descripcion: "Teclado en español con marco plateado.",
    imagen: "/img/teclado-hp.jpeg",
    stock: 20
  },
    {
    id: 4,
    nombre: "Mouse ergonómico Logitech MX Master 3",
    precio: 1200,
    categoria: "Mouses",
    descripcion: "Mouse ergonómico con sensor óptico de alta precisión.",
    imagen: "/img/mouse-logitech.jpeg",
    stock: 15
  },
  {
    id: 5,
    nombre: "Cargador USB-C Anker PowerPort III",
    precio: 600,
    categoria: "Cargadores",
    descripcion: "Cargador rápido con tecnología PowerIQ 3.0.",
    imagen: "/img/cargador-anker.jpg",
    stock: 30
  },
  {
    id: 6,
    nombre: "Memoria RAM Corsair Vengeance LPX 16GB",
    precio: 1500,
    categoria: "Memorias RAM",
    descripcion: "Kit de memoria RAM DDR4 de alta velocidad para gaming.",
    imagen: "/img/ram-corsair.jpg",
    stock: 10
  }
];