document.addEventListener("DOMContentLoaded", () => {
  const formRegistro = document.getElementById("registroForm");
  if (!formRegistro) {
    console.error("No se encontró el formulario #registroForm en el DOM.");
    return;
  }

  formRegistro.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!nombre || !email || !password) {
      alert("Todos los campos son obligatorios");
      return;
    }

    try {
      // Enviar el nuevo usuario al backend
      const res = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error al registrar usuario");
        return;
      }

      // Registro exitoso
      alert("Usuario registrado con éxito");
      window.location.href = "./login.html";

    } catch (error) {
      console.error("Error en el registro:", error);
      alert("Hubo un problema al registrar el usuario.");
    }
  });
});
