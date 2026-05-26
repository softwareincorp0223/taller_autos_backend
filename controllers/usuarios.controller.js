import bcrypt from "bcryptjs";
import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

const sanitizeUser = (usuario) => {
  const { password, ...usuarioSeguro } = usuario;
  return usuarioSeguro;
};

export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await find("usuarios", {
      columns: "id_usuario, nombre, usuario, rol, activo, fecha_registro",
      orderBy: "id_usuario DESC",
    });

    res.json({
      ok: true,
      usuarios,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al obtener usuarios",
      error,
    });
  }
};

export const crearUsuario = async (req, res) => {
  try {
    const {
      nombre,
      usuario,
      password,
      rol = "recepcion",
      activo = 1,
    } = req.body;

    if (!nombre || !usuario || !password) {
      return res.status(400).json({
        ok: false,
        msg: "Nombre, usuario y contraseña son obligatorios",
      });
    }

    const usuarioExiste = await findOne("usuarios", "usuario", usuario);

    if (usuarioExiste) {
      return res.status(409).json({
        ok: false,
        msg: "El usuario ya existe",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await insert("usuarios", {
      nombre,
      usuario,
      password: passwordHash,
      rol,
      activo: Number(activo),
    });

    const nuevoUsuario = await findOne("usuarios", "id_usuario", result.insertId);

    res.status(201).json({
      ok: true,
      msg: "Usuario registrado",
      usuario: sanitizeUser(nuevoUsuario),
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al registrar usuario",
      error,
    });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, usuario, password, rol, activo } = req.body;
    const data = {};

    if (nombre) data.nombre = nombre;
    if (usuario) data.usuario = usuario;
    if (rol) data.rol = rol;
    if (activo !== undefined) data.activo = Number(activo);
    if (password) data.password = await bcrypt.hash(password, 10);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay datos para actualizar",
      });
    }

    await update("usuarios", data, "id_usuario", id);
    const usuarioActualizado = await findOne("usuarios", "id_usuario", id);

    res.json({
      ok: true,
      msg: "Usuario actualizado",
      usuario: sanitizeUser(usuarioActualizado),
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al actualizar usuario",
      error,
    });
  }
};

export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    await remove("usuarios", "id_usuario", id);

    res.json({
      ok: true,
      msg: "Usuario eliminado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al eliminar usuario",
      error,
    });
  }
};
