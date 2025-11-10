// js/checkout.js
document.addEventListener("DOMContentLoaded", () => {
  const btnComprar = document.getElementById("btnComprar");

  // Obtener usuario activo
  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!usuarioActivo) {
    alert("Debes iniciar sesión para realizar la compra.");
    window.location.href = "login.html";
    return;
  }

  btnComprar.addEventListener("click", async () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    // Crear resumen de la orden
    let resumen = "Resumen de tu compra:\n\n";
    let total = 0;
    carrito.forEach(p => {
      resumen += `${p.nombre} x ${p.cantidad} = $${(p.precio * p.cantidad).toLocaleString()}\n`;
      total += p.precio * p.cantidad;
    });
    resumen += `\nTotal: $${total.toLocaleString()}\n\n¿Deseas confirmar la compra?`;

    // Confirmación del usuario
    const confirmacion = confirm(resumen);
    if (!confirmacion) return;

    // Crear objeto de la orden para enviar al backend
    const nuevaOrden = {
      usuarioId: usuarioActivo.id,
      productos: carrito.map(p => ({ id: p.id, cantidad: p.cantidad }))
    };

    try {
      const res = await fetch("http://localhost:3000/ordenes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaOrden)
      });

      if (!res.ok) throw new Error("Error al procesar la compra");

      const ordenCreada = await res.json();
      alert(`¡Compra realizada con éxito! ID de la orden: ${ordenCreada.id}`);

      // Vaciar carrito y redirigir al inicio
      localStorage.removeItem("carrito");
      window.location.href = "../index.html";

    } catch (error) {
      console.error(error);
      alert("Hubo un error al procesar tu compra. Intenta nuevamente.");
    }
  });
});
