import express from "express";
import fs from "fs";
import bcrypt from "bcrypt";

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

// Registrar un usuario con contraseña encriptada
router.post("/", async (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  try {
    const usuarios = JSON.parse(fs.readFileSync(pathUsuarios, "utf-8"));

    // Verificar si el email ya existe
    const existe = usuarios.some((u) => u.email === email);
    if (existe) {
      return res.status(400).json({ error: "Ese email ya está registrado" });
    }

    // 🔥 HASH DE CONTRASEÑA
    const passwordHasheada = await bcrypt.hash(password, 10);

    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre,
      email,
      password: passwordHasheada
    };

    usuarios.push(nuevoUsuario);

    fs.writeFileSync(pathUsuarios, JSON.stringify(usuarios, null, 2));

    res.status(201).json({
      mensaje: "Usuario registrado correctamente",
      usuario: { id: nuevoUsuario.id, nombre, email }
    });
  } catch (error) {
    res.status(500).json({ error: "No se pudo guardar el usuario" });
  }
});

export default router;
