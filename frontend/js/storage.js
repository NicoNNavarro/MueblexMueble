// --- Funciones reutilizables para manejar el localStorage ---

// Obtener el carrito almacenado (si no existe, devuelve un array vacío)
export const obtenerCarrito = () => {
  const carrito = localStorage.getItem('carrito');
  return carrito ? JSON.parse(carrito) : [];
};

// Guardar el carrito en localStorage
export const guardarCarrito = (carrito) => {
  localStorage.setItem('carrito', JSON.stringify(carrito));
};

// Vaciar el carrito (por ejemplo, después de comprar)
export const limpiarCarrito = () => {
  localStorage.removeItem('carrito');
};
