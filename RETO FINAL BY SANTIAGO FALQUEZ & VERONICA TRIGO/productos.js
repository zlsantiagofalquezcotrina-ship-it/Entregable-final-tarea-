// BASE DE DATOS DE PRODUCTOS
const productos = [
  // HOMBRE (1-4)
  {
    id: 1,
    nombre: "Camiseta Oversize Dark Green Baroque",
    categoria: "hombre",
    precio: 89000,
    precioSale: 62300,
    descuento: 30,
    imagenFront: "img/camisa verde.jpg",
    imagenBack: "img/camisa verde reverso.jpg",
    descripcion: "Camiseta oversize de alta calidad con diseño barroco en verde oscuro"
  },
  {
    id: 2,
    nombre: "Jeans Destroyed",
    categoria: "hombre",
    precio: 120000,
    precioSale: 96000,
    descuento: 20,
    imagenFront: "img/pantalon 4.jpg",
    imagenBack: "img/pantalon 4 reverso.jpg",
    descripcion: "Jeans de estilo destroyed con detalles rotos y desgastados"
  },
  {
    id: 7,
    nombre: "Camiseta Manga Larga Fallen Liberty",
    categoria: "hombre",
    precio: 65000,
    precioSale: 45500,
    descuento: 30,
    imagenFront: "img/reeplazo.jpg",
    imagenBack: "img/reemplazo reverso.jpg",
    descripcion: "Camiseta manga larga con estampado artístico de libertad caída"
  },
  {
    id: 8,
    nombre: "Pantalón Cargo Denim Heavy Wash",
    categoria: "hombre",
    precio: 150000,
    precioSale: 105000,
    descuento: 30,
    imagenFront: "img/pantalon 3.png",
    imagenBack: "img/pantalon 3 reverso.png",
    descripcion: "Pantalón cargo denim con lavado pesado y bolsillos funcionales"
  },
  
  // MUJER (3-6)
  {
    id: 3,
    nombre: "Un Collar Gótico Emo Punk Grunge Y2k Cross",
    categoria: "accesorios",
    precio: 89000,
    precioSale: 53400,
    descuento: 40,
    imagenFront: "img/collar main.webp",
    imagenBack: "img/collar.webp",
    descripcion: "Collar gótico auténtico con cruz joyería gótica de diseño icónico. Perfecto para el estilo emo, punk y grunge Y2k. Accesorio imprescindible para completar tu look alternativo."
  },
  {
    id: 4,
    nombre: "Buzo Oversize Grunge",
    categoria: "mujer",
    precio: 75000,
    precioSale: 56250,
    descuento: 25,
    imagenFront: "img/reeplazo.jpg",
    imagenBack: "img/reemplazo reverso.jpg",
    descripcion: "Buzo oversize con diseño grunge perfecto para el estilo casual y alternativo. Confeccionado con tela de alta calidad, ofrece comodidad y una silueta relajada que combina con cualquier outfit de tu guardarropa grunge."
  },
  {
    id: 9,
    nombre: "Esqueleto Negro",
    categoria: "mujer",
    precio: 65000,
    precioSale: 45500,
    descuento: 30,
    imagenFront: "img/23.jfif",
    imagenBack: "img/23.jfif",
    descripcion: "Top esqueleto negro con diseño gótico moderno"
  },
  {
    id: 10,
    nombre: "Jean de Cruces",
    categoria: "mujer",
    precio: 150000,
    precioSale: 105000,
    descuento: 30,
    imagenFront: "img/26.jfif",
    imagenBack: "img/26.jfif",
    descripcion: "Jean con cruces decorativas, estilo gótico urbano"
  },
  
  // ACCESORIOS (5-8)
  {
    id: 5,
    nombre: "Collar Gótico Emo Punk Grunge Y2k Cross",
    categoria: "accesorios",
    precio: 89000,
    precioSale: 53400,
    descuento: 40,
    imagenFront: "img/collar main.webp",
    imagenBack: "img/collar.webp",
    descripcion: "Collar gótico con cruz joyería gótica auténtica y diseño icónico"
  },
  {
    id: 6,
    nombre: "Cinturón Vaquera Punk Grunge",
    categoria: "accesorios",
    precio: 47257,
    precioSale: 33080,
    descuento: 30,
    imagenFront: "img/cinturon 2.webp",
    imagenBack: "img/cinturon 3.webp",
    descripcion: "Cinturón de mujer con estilo vaquero rockero punk"
  },
  {
    id: 11,
    nombre: "Pulseras Góticas de Cadena",
    categoria: "accesorios",
    precio: 42000,
    precioSale: 29400,
    descuento: 30,
    imagenFront: "img/picos.webp",
    imagenBack: "img/picos 2.avif",
    descripcion: "3 piezas de pulsera de cadena gótica de cuero sintético unisex"
  },
  {
    id: 12,
    nombre: "Sombrero De Fiesta Y2k",
    categoria: "accesorios",
    precio: 38913,
    precioSale: 27239,
    descuento: 30,
    imagenFront: "img/gato.webp",
    imagenBack: "img/gato 2.webp",
    descripcion: "Sombrero con temática Y2k, perfecto para fiestas y eventos"
  }
];

// Guardar productos en localStorage
if (!localStorage.getItem('productosDB')) {
  localStorage.setItem('productosDB', JSON.stringify(productos));
}

// CARRITO - Funciones
function agregarAlCarrito(id, cantidad = 1) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const producto = productos.find(p => p.id === id);
  
  if (!producto) return;
  
  const itemExistente = carrito.find(item => item.id === id);
  
  if (itemExistente) {
    itemExistente.cantidad += cantidad;
  } else {
    carrito.push({
      ...producto,
      cantidad: cantidad
    });
  }
  
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarNotificacion(`${producto.nombre} agregado al carrito`);
}

function eliminarDelCarrito(id) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito = carrito.filter(item => item.id !== id);
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function actualizarCantidad(id, cantidad) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const item = carrito.find(item => item.id === id);
  if (item) {
    item.cantidad = Math.max(1, cantidad);
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }
  // Opcional: notificar el cambio
  if (window.actualizarResumen) {
    window.actualizarResumen();
  }
}

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem('carrito')) || [];
}

function calcularTotal() {
  const carrito = obtenerCarrito();
  return carrito.reduce((total, item) => total + (item.precioSale * item.cantidad), 0);
}

function mostrarNotificacion(mensaje) {
  const notif = document.createElement('div');
  notif.className = 'notificacion';
  notif.textContent = mensaje;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2000);
}

// BÚSQUEDA - Funciones
function buscarProductos(termino) {
  const termine = termino.toLowerCase().trim();
  if (termine.length === 0) return productos;
  
  return productos.filter(p => 
    p.nombre.toLowerCase().includes(termine) ||
    p.descripcion.toLowerCase().includes(termine) ||
    p.categoria.toLowerCase().includes(termine)
  );
}
