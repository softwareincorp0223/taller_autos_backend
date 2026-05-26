import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

export const obtenerClientes = async (req, res) => {
  try {
    const clientes = await find("clientes", {
      orderBy: "id_cliente DESC",
    });

    res.json({
      ok: true,
      clientes,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const obtenerCliente = async (req, res) => {
  try {
    const { id } = req.params;

    const cliente = await findOne(
      "clientes",
      "id_cliente",
      id
    );

    if (!cliente) {
      return res.status(404).json({
        ok: false,
        msg: "Cliente no encontrado",
      });
    }

    res.json({
      ok: true,
      cliente,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const crearCliente = async (req, res) => {
  try {
    const {
      nombre,
      telefono,
      correo,
      direccion,
    } = req.body;

    await insert("clientes", {
      nombre,
      telefono,
      correo,
      direccion,
    });

    res.json({
      ok: true,
      msg: "Cliente registrado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const actualizarCliente = async (req, res) => {
  try {
    const { id } = req.params;

    await update(
      "clientes",
      req.body,
      "id_cliente",
      id
    );

    res.json({
      ok: true,
      msg: "Cliente actualizado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const eliminarCliente = async (req, res) => {
  try {
    const { id } = req.params;

    await remove(
      "clientes",
      "id_cliente",
      id
    );

    res.json({
      ok: true,
      msg: "Cliente eliminado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};