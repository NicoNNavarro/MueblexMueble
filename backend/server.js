import express from "express";
import productosRoutes from "./routes/productos.js";
import usuariosRoutes from "./routes/usuarios.js";
import ordenesRoutes from "./routes/ordenes.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos del frontend (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "../frontend")));

// Servir también las imágenes del frontend/public
app.use("/img", express.static(path.join(__dirname, "../frontend/public/img")));

// Rutas del backend (sin /api)
app.use("/productos", productosRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/ordenes", ordenesRoutes);

// Página principal → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
});
