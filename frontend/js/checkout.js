document.getElementById("btnComprar").addEventListener("click", async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return Swal.fire({
      icon: "error",
      title: "Sesión expirada",
      text: "Por favor inicia sesión nuevamente.",
      confirmButtonColor: "#B23A20"
    });
  }

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {
    return Swal.fire({
      icon: "warning",
      title: "Carrito vacío",
      text: "Agrega productos antes de comprar.",
      confirmButtonColor: "#B23A20"
    });
  }

  try {
    const response = await fetch("http://localhost:3000/ordenes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        productos: carrito.map(p => ({
          id: p.id,
          cantidad: p.cantidad
        }))
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return Swal.fire({
        icon: "error",
        title: "Error al procesar",
        text: data.error || data.message || "No se pudo completar la compra.",
        confirmButtonColor: "#B23A20"
      });
    }

    // 🟢 COMPRA EXITOSA → SWEET ALERT + REDIRECCIÓN
    Swal.fire({
      icon: "success",
      title: "¡Compra realizada!",
      text: "Tu pedido ha sido confirmado.",
      confirmButtonColor: "#B23A20"
    }).then(() => {
      localStorage.removeItem("carrito"); // Vaciar carrito
      window.location.href = "../index.html"; // REDIRIGIR AL HOME
    });

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error inesperado",
      text: "Intenta nuevamente en unos instantes.",
      confirmButtonColor: "#B23A20"
    });
  }
});
