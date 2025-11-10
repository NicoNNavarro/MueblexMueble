import express from "express";
import fs from "fs";
import path, { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();
const dataPath = join(__dirname, "../data/productos.json");

// Listar todos los productos
router.get("/", (req, res) => {
  try {
    const productos = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    res.json(productos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al leer productos" });
  }
});

// Filtrar productos por categoría
router.get("/categoria/:categoria", (req, res) => {
  try {
    const categoria = req.params.categoria.toLowerCase();
    const productos = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const filtrados = productos.filter(
      (p) => p.categoria && p.categoria.toLowerCase() === categoria
    );
    res.json(filtrados);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al filtrar productos" });
  }
});

export default router;

