import express from "express";
import fs from "fs";

const router = express.Router();
const pathOrdenes = "./data/ordenes.json";
const pathUsuarios = "./data/usuarios.json";
const pathProductos = "./data/productos.json";

//  Obtener todas las órdenes
router.get("/", (req, res) => {
  const ordenes = JSON.parse(fs.readFileSync(pathOrdenes, "utf-8"));
  res.json(ordenes);
});

//  Crear una nueva orden
router.post("/", (req, res) => {
  const { usuarioId, productos } = req.body;

  if (!usuarioId || !productos || productos.length === 0) {
    return res.status(400).json({ error: "Faltan datos en la orden" });
  }

  // Leer los datos existentes
  const ordenes = JSON.parse(fs.readFileSync(pathOrdenes, "utf-8"));
  const usuarios = JSON.parse(fs.readFileSync(pathUsuarios, "utf-8"));
  const productosBD = JSON.parse(fs.readFileSync(pathProductos, "utf-8"));

  // Buscar el usuario
  const usuario = usuarios.find(u => u.id === usuarioId);
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  // Calcular total y validar productos
  let total = 0;
  const detalle = productos.map(p => {
    const prod = productosBD.find(prod => prod.id === p.id);
    if (prod) {
      total += prod.precio * (p.cantidad || 1);
      return { ...prod, cantidad: p.cantidad || 1 };
    }
  }).filter(Boolean);

  // Crear nueva orden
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
