import express from "express";
import fs from "fs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();
const pathUsuarios = "./data/usuarios.json";
const SECRET_KEY = "mi_clave_super_secreta";

// =======================================================
//  🔐 LOGIN
// =======================================================
router.post("/", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email y contraseña son obligatorios" });

  try {
    const usuarios = JSON.parse(fs.readFileSync(pathUsuarios, "utf-8"));
    const usuario = usuarios.find(u => u.email === email);

    if (!usuario)
      return res.status(400).json({ message: "Credenciales incorrectas" });

    const esValida = await bcrypt.compare(password, usuario.password);
    if (!esValida)
      return res.status(400).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Login exitoso",
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    });

  } catch (err) {
    return res.status(500).json({ message: "Error en el servidor" });
  }
});

// =======================================================
//  🔍 VALIDAR TOKEN
// =======================================================
router.get("/validar-token", (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: "Token requerido" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    return res.json({ valido: true, usuario: decoded });

  } catch (err) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
});

export default router;
