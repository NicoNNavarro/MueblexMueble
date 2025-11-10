import express from "express";
import fs from "fs";

const router = express.Router();
const pathUsuarios = "./data/usuarios.json";

// Obtener todos los usuarios
router.get("/", (req, res) => {
  try {
    const usuarios = JSON.parse(fs.readFileSync(pathUsuarios, "utf-8"));
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: "No se pudieron leer los usuarios" });
  }
});

// Agregar un usuario
router.post("/", (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  try {
    const usuarios = JSON.parse(fs.readFileSync(pathUsuarios, "utf-8"));
    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre,
      email,
      password
    };
    usuarios.push(nuevoUsuario);
    fs.writeFileSync(pathUsuarios, JSON.stringify(usuarios, null, 2));
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ error: "No se pudo guardar el usuario" });
  }
});

export default router;

