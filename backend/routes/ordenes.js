import express from "express";
import fs from "fs";
import { verificarToken } from "./authMiddleware.js";

const router = express.Router();
const pathOrdenes = "./data/ordenes.json";
const pathUsuarios = "./data/usuarios.json";
const pathProductos = "./data/productos.json";

// Obtener todas las órdenes
router.get("/", (req, res) => {
  const ordenes = JSON.parse(fs.readFileSync(pathOrdenes, "utf-8"));
  res.json(ordenes);
});

// Crear una nueva orden (ruta protegida)
router.post("/", verificarToken, (req, res) => {
  const { productos } = req.body;
  const usuarioId = req.user.id;

  if (!productos || productos.length === 0) return res.status(400).json({ error: "Faltan datos en la orden" });

  const ordenes = JSON.parse(fs.readFileSync(pathOrdenes, "utf-8"));
  const usuarios = JSON.parse(fs.readFileSync(pathUsuarios, "utf-8"));
  const productosBD = JSON.parse(fs.readFileSync(pathProductos, "utf-8"));

  const usuario = usuarios.find(u => u.id === usuarioId);
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  let total = 0;
  const detalle = productos.map(p => {
    const prod = productosBD.find(prod => prod.id === p.id);
    if (prod) {
      total += prod.precio * (p.cantidad || 1);
      return { ...prod, cantidad: p.cantidad || 1 };
    }
  }).filter(Boolean);

  const nuevaOrden = {
    id: ordenes.length + 1,
    usuarioId,
    fecha: new Date().toISOString(),
    productos: detalle,
    total
  };

  ordenes.push(nuevaOrden);
  fs.writeFileSync(pathOrdenes, JSON.stringify(ordenes, null, 2));

  res.status(201).json(nuevaOrden);
});

export default router;
