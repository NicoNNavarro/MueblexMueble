document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.getElementById("loginForm");
  if (!formLogin) {
    console.error("No se encontró el formulario #loginForm en el DOM.");
    return;
  }

  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      // 🔹 Pedimos los usuarios al backend
      const res = await fetch("http://localhost:3000/usuarios");
      if (!res.ok) throw new Error("Error al obtener los usuarios");
      const usuarios = await res.json();

      // Buscar usuario que coincida
      const usuarioEncontrado = usuarios.find(
        (u) => u.email === email && u.password === password
      );

      if (usuarioEncontrado) {
        localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));
        alert(`Bienvenido ${usuarioEncontrado.nombre}`);
        window.location.href = "../index.html";
      } else {
        alert("Email o contraseña incorrectos");
      }
    } catch (error) {
      console.error("Error en el login:", error);
      alert("Hubo un problema al iniciar sesión.");
    }
  });
});
