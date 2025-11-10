
document.addEventListener("DOMContentLoaded", () => {
  const contenedorSesion = document.getElementById("usuarioSesion");
  if (!contenedorSesion) return;

  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));

  if (usuarioActivo) {
    contenedorSesion.innerHTML = `
      <div class="flex items-center space-x-4">
        <div class="flex items-center bg-[#E25822] text-white px-4 py-1.5 rounded-full shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="white" class="w-5 h-5 mr-2">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 19.125a7.125 7.125 0 0115 0v.375H4.5v-.375z" />
          </svg>
          <span class="font-medium">${usuarioActivo.nombre}</span>
        </div>
        <button id="btnCerrarSesion" class="hover:text-[#B23A20] font-medium">
          Cerrar sesión
        </button>
      </div>
    `;

    // Ocultar el link de login si existe
    const linkLogin = document.querySelector('a[href="pages/login.html"], a[href="login.html"]');
    if (linkLogin) linkLogin.style.display = "none";

    // Acción de cierre de sesión
    document.getElementById("btnCerrarSesion").addEventListener("click", () => {
      localStorage.removeItem("usuarioActivo");
      window.location.href = "pages/login.html";
    });
  } else {
    contenedorSesion.innerHTML = `
      <a href="pages/login.html" class="hover:text-[#B23A20] font-medium">Iniciar sesión</a>
    `;
  }
});

