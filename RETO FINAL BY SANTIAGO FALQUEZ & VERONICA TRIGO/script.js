// Script principal - Funcionalidades generales

// Botón "Comprar ahora" en el hero
const shopBtn = document.getElementById('shopBtn');
if (shopBtn) {
  shopBtn.addEventListener('click', () => {
    window.location.href = 'shop.html';
  });
}

// Botón "Ver todo" en la sección NEW IN
const verTodo = document.getElementById('verTodo');
if (verTodo) {
  verTodo.addEventListener('click', () => {
    window.location.href = 'buscar.html';
  });
}

// Cargar productos en la página de inicio
function cargarProductosHome() {
  const productsContainer = document.getElementById('products');
  if (!productsContainer) return;

  // Mostrar solo 4 productos destacados
  const productosDestacados = [1, 3, 5, 4]; // IDs de productos
  
  const productosDb = JSON.parse(localStorage.getItem('productosDB')) || [];
  const mostrados = productosDb.filter(p => productosDestacados.includes(p.id));

  productsContainer.innerHTML = mostrados.map(producto => `
    <div class="product">
      <div class="product-img-container">
        <img src="${producto.imagenFront}" class="front" alt="${producto.nombre}">
        <img src="${producto.imagenBack}" class="back" alt="${producto.nombre}">
      </div>
      <div class="discount">${producto.descuento > 0 ? '-' + producto.descuento + '%' : 'NUEVO'}</div>
      <h4>${producto.nombre}</h4>
      <p class="precio">
        <span style="text-decoration: line-through; color: #999; margin-right: 5px;">$${producto.precio.toLocaleString()}</span>
        <span style="color: #2a8f60; font-weight: bold;">$${producto.precioSale.toLocaleString()}</span>
      </p>
    </div>
  `).join('');
}

// Cargar al iniciar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', cargarProductosHome);
} else {
  cargarProductosHome();
}
