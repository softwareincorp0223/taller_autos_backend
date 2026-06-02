import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

export const obtenerClientes = async (req, res) => {
  try {
    const clientes = await find("clientes c", {
      columns: `
        c.*,
        COUNT(DISTINCT v.id_vehiculo) AS total_vehiculos,
        COUNT(DISTINCT ci.id_cita) AS total_citas,
        COUNT(DISTINCT s.id_servicio) AS total_servicios
      `,
      joins: [
        {
          type: "LEFT",
          table: "vehiculos v",
          on: "v.id_cliente = c.id_cliente",
        },
        {
          type: "LEFT",
          table: "citas ci",
          on: "ci.id_cliente = c.id_cliente",
        },
        {
          type: "LEFT",
          table: "servicios s",
          on: "s.id_cliente = c.id_cliente",
        },
      ],
      groupBy: "c.id_cliente",
      orderBy: "c.id_cliente DESC",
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
      activo = 1,
    } = req.body;

    if (!nombre) {
      return res.status(400).json({
        ok: false,
        msg: "El nombre del cliente es obligatorio",
      });
    }

    const result = await insert("clientes", {
      nombre,
      telefono,
      correo,
      direccion,
      activo: Number(activo),
    });

    const cliente = await findOne("clientes", "id_cliente", result.insertId);

    res.status(201).json({
      ok: true,
      msg: "Cliente registrado",
      cliente,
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
    const {
      nombre,
      telefono,
      correo,
      direccion,
      activo,
    } = req.body;

    const data = {};

    if (nombre) data.nombre = nombre;
    if (telefono !== undefined) data.telefono = telefono;
    if (correo !== undefined) data.correo = correo;
    if (direccion !== undefined) data.direccion = direccion;
    if (activo !== undefined) data.activo = Number(activo);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay datos para actualizar",
      });
    }

    await update(
      "clientes",
      data,
      "id_cliente",
      id
    );

    const cliente = await findOne("clientes", "id_cliente", id);

    res.json({
      ok: true,
      msg: "Cliente actualizado",
      cliente,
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
