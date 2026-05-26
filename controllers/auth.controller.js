import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findOne } from "../helpers/dbHelpers.js";

const getUserPassword = (usuario) => {
  return usuario.password || usuario.contrasena || usuario.clave || usuario.password_hash;
};

const removeSensitiveFields = (usuario) => {
  const { password, contrasena, clave, password_hash, ...usuarioSeguro } = usuario;
  return usuarioSeguro;
};

export const login = async (req, res) => {
  try {
    const usuarioLogin = req.body.usuario || req.body.correo || req.body.email;
    const password = req.body.password || req.body.contrasena;

    if (!usuarioLogin || !password) {
      return res.status(400).json({
        ok: false,
        msg: "Usuario y contraseña son obligatorios",
      });
    }

    const usuario = await findOne("usuarios", "usuario", usuarioLogin);

    if (!usuario) {
      return res.status(401).json({
        ok: false,
        msg: "Credenciales incorrectas",
      });
    }

    const passwordGuardado = getUserPassword(usuario);

    if (!passwordGuardado) {
      return res.status(500).json({
        ok: false,
        msg: "El usuario no tiene contraseña configurada",
      });
    }

    const passwordValido = passwordGuardado.startsWith("$2")
      ? await bcrypt.compare(password, passwordGuardado)
      : password === passwordGuardado;

    if (!passwordValido) {
      return res.status(401).json({
        ok: false,
        msg: "Credenciales incorrectas",
      });
    }

    const id = usuario.id_usuario || usuario.usuario_id || usuario.id;
    const token = jwt.sign(
      {
        id,
        usuario: usuario.usuario,
        rol: usuario.rol,
      },
      process.env.JWT_SECRET || "taller_autos_secret",
      { expiresIn: "8h" }
    );

    res.json({
      ok: true,
      token,
      usuario: removeSensitiveFields(usuario),
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al iniciar sesión",
      error,
    });
  }
};
