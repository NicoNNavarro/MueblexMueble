// js/index.js

// Funciones para manejar el carrito con localStorage
function obtenerCarrito() {
  const carrito = localStorage.getItem("carrito");
  return carrito ? JSON.parse(carrito) : [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Función principal para cargar los productos destacados
async function cargarDestacados() {
  try {
    const res = await fetch("data/productos.json");
    const productos = await res.json();

    const contenedor = document.getElementById("contenedorDestacados");
    contenedor.innerHTML = "";

    // Mezclar y mostrar 3 productos aleatorios
    const destacados = productos.sort(() => Math.random() - 0.5).slice(0, 3);

    destacados.forEach((p) => {
      const card = document.createElement("div");
      card.className =
        "bg-white shadow-lg rounded-2xl overflow-hidden transition transform hover:scale-105 duration-300";

      card.innerHTML = `
        <img src="${p.imagen}" alt="${p.nombre}" class="w-full h-60 object-cover">
        <div class="p-6">
          <h4 class="text-xl font-semibold">${p.nombre}</h4>
          <p class="text-sm text-gray-600 mb-2">${p.categoria}</p>
          <span class="block text-lg font-bold text-[#E25822]">$${p.precio.toLocaleString("es-AR")}</span>
          <button class="mt-4 w-full bg-[#E25822] hover:bg-[#B23A20] text-white font-semibold py-2 px-4 rounded-lg transition">
            Agregar al carrito
          </button>
        </div>
      `;

      // --- Evento para agregar al carrito ---
      card.querySelector("button").addEventListener("click", () => {
        let carrito = obtenerCarrito();

        const productoExistente = carrito.find((item) => item.id === p.id);
        if (productoExistente) {
          productoExistente.cantidad += 1;
        } else {
          carrito.push({ ...p, cantidad: 1 });
        }

        guardarCarrito(carrito);
        alert(`${p.nombre} fue agregado al carrito 🛒`);
      });

      contenedor.appendChild(card);
    });
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
}

// Ejecutar al cargar la página
document.addEventListener("DOMContentLoaded", cargarDestacados);
