import express from "express";
import cors from "cors";

import productosRoutes from "./routes/productos.js";
import usuariosRoutes from "./routes/usuarios.js";
import ordenesRoutes from "./routes/ordenes.js";
import loginRoutes from "./routes/login.js";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// ================================
//   🔥 CORS — MUY IMPORTANTE
// ================================
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/img", express.static(path.join(__dirname, "../frontend/public/img")));

// Rutas backend
app.use("/productos", productosRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/ordenes", ordenesRoutes);
app.use("/login", loginRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
});
