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
      // Verificar si ya existe ese usuario
      const resUsuarios = await fetch("http://localhost:3000/usuarios");
      const usuarios = await resUsuarios.json();
      const existe = usuarios.some((u) => u.email === email);

      if (existe) {
        alert("Ese email ya está registrado");
        return;
      }

      // Crear el nuevo usuario
      const nuevoUsuario = { nombre, email, password };

      // 🔹 Enviar al backend (POST)
      const res = await fetch("http://localhost:3000/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUsuario),
      });

      if (res.ok) {
        alert("Usuario registrado con éxito");
        window.location.href = "./login.html";
      } else {
        alert("Error al registrar usuario");
      }
    } catch (error) {
      console.error("Error en el registro:", error);
      alert("Hubo un problema al registrar el usuario.");
    }
  });
});

