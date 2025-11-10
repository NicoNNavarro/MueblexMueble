// js/carrito.js


document.addEventListener("DOMContentLoaded", () => {
  const carritoContainer = document.getElementById("carritoContainer");
  const totalContainer = document.getElementById("totalContainer");

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {
    carritoContainer.innerHTML = `<p class="text-center text-gray-600">Tu carrito está vacío 🛍️</p>`;
    return;
  }

  let total = 0;

  carrito.forEach(producto => {
    total += producto.precio * producto.cantidad;

    const item = document.createElement("div");
    item.className = "flex justify-between items-center bg-white p-4 rounded-lg shadow mb-4";

    item.innerHTML = `
      <div>
        <h3 class="font-semibold">${producto.nombre}</h3>
        <p class="text-sm text-gray-600">${producto.categoria}</p>
        <p class="text-[#B23A20] font-bold">$${producto.precio.toLocaleString()} x ${producto.cantidad}</p>
      </div>
      <button class="bg-[#E25822] text-white px-3 py-1 rounded remove-btn" data-id="${producto.id}">Eliminar</button>
    `;

    carritoContainer.appendChild(item);
  });

  totalContainer.textContent = `Total: $${total.toLocaleString()}`;

  // Eliminar producto
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = parseInt(e.target.dataset.id);
      const nuevoCarrito = carrito.filter(p => p.id !== id);
      localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
      location.reload();
    });
  });
});

