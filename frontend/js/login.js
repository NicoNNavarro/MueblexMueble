document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.getElementById("loginForm");

  if (!formLogin) return;

  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return Swal.fire({
          icon: "error",
          title: "Error al iniciar sesión",
          text: data.message || "Credenciales incorrectas",
          confirmButtonColor: "#B23A20"
        });
      }

      // Guardamos token y usuario
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuarioActivo", JSON.stringify(data.usuario));

      // 🔥 SWEET ALERT DE BIENVENIDA ELEGANTE
      Swal.fire({
        icon: "success",
        title: `¡Bienvenido, ${data.usuario.nombre}!`,
        text: "Nos alegra verte de nuevo ❤️",
        confirmButtonColor: "#B23A20",
        background: "#FFF7F3",
        color: "#4A2C2A"
      }).then(() => {
        window.location.href = "../index.html";
      });

    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error inesperado",
        text: "Ocurrió un problema al iniciar sesión.",
        confirmButtonColor: "#B23A20"
      });
    }
  });
});


// =======================================================
//  🔥 Validación automática del token
// =======================================================
(async () => {
  const token = localStorage.getItem("token");
  if (!token) return;

  try {
    const res = await fetch("http://localhost:3000/login/validar-token", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    if (!res.ok) {
      console.warn("Token inválido — eliminando datos");
      localStorage.removeItem("token");
      localStorage.removeItem("usuarioActivo");
      return;
    }

    console.log("Token válido ✔️");

  } catch (err) {
    console.error("Error validando token:", err);
  }
})();
