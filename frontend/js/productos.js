document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("productosContainer");
  const filtro = document.getElementById("filtroCategoria"); // Nuevo: referencia al filtro
  let productos = [];

  try {
    const res = await fetch("http://localhost:3000/productos");
    productos = await res.json();
    mostrarProductos(productos);
  } catch (error) {
    console.error("Error al cargar productos:", error);
    container.innerHTML = "<p class='text-center text-red-500'>No se pudieron cargar los productos.</p>";
  }

  // === Evento de cambio del filtro ===
  filtro.addEventListener("change", () => {
    const categoriaSeleccionada = filtro.value;
    if (categoriaSeleccionada === "todos") {
      mostrarProductos(productos);
    } else {
      const filtrados = productos.filter(p => p.categoria === categoriaSeleccionada);
      mostrarProductos(filtrados);
    }
  });

  // === Función para mostrar productos ===
  function mostrarProductos(lista) {
    container.innerHTML = ""; // limpiar antes de volver a renderizar

    lista.forEach(producto => {
      const card = document.createElement("div");
      card.className = "bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform";

      card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}" class="rounded-xl mb-4 w-full h-56 object-cover">
        <h3 class="text-xl font-semibold text-gray-800 mb-2">${producto.nombre}</h3>
        <p class="text-gray-500 mb-2">${producto.categoria}</p>
        <p class="text-lg font-bold text-amber-600 mb-4">$${producto.precio.toLocaleString()}</p>
        <button class="btnAgregar bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg w-full">
          Agregar al carrito
        </button>
      `;

      container.appendChild(card);

      // Evento para agregar al carrito
      const boton = card.querySelector(".btnAgregar");
      boton.addEventListener("click", () => agregarAlCarrito(producto));
    });
  }
});

// === Función para agregar productos al carrito ===
function agregarAlCarrito(producto) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const existente = carrito.find(item => item.id === producto.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));

  // Pequeña confirmación visual
  alert(`🛒 ${producto.nombre} agregado al carrito`);
}
