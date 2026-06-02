import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

const getServicio = async (idServicio) => {
  return findOne("servicios", "id_servicio", idServicio);
};

export const obtenerHistorial = async (req, res) => {
  try {
    const historial = await find("historial_servicios h", {
      columns: `
        h.*,
        s.detalle_fallo,
        c.nombre AS cliente,
        v.marca,
        v.modelo,
        v.placas
      `,
      joins: [
        { type: "LEFT", table: "servicios s", on: "s.id_servicio = h.id_servicio" },
        { type: "LEFT", table: "clientes c", on: "c.id_cliente = h.id_cliente" },
        { type: "LEFT", table: "vehiculos v", on: "v.id_vehiculo = h.id_vehiculo" },
      ],
      orderBy: "h.id_historial DESC",
    });

    res.json({ ok: true, historial });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al obtener historial", error });
  }
};

export const crearHistorial = async (req, res) => {
  try {
    const { id_servicio, descripcion = null } = req.body;

    if (!id_servicio) {
      return res.status(400).json({ ok: false, msg: "El servicio es obligatorio" });
    }

    const servicio = await getServicio(id_servicio);

    if (!servicio) {
      return res.status(404).json({ ok: false, msg: "Servicio no encontrado" });
    }

    const result = await insert("historial_servicios", {
      id_cliente: servicio.id_cliente,
      id_vehiculo: servicio.id_vehiculo,
      id_servicio,
      descripcion,
    });
    const item = await findOne("historial_servicios", "id_historial", result.insertId);

    res.status(201).json({ ok: true, msg: "Historial registrado", item });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al registrar historial", error });
  }
};

export const actualizarHistorial = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_servicio, descripcion } = req.body;
    const data = {};

    if (id_servicio) {
      const servicio = await getServicio(id_servicio);

      if (!servicio) {
        return res.status(404).json({ ok: false, msg: "Servicio no encontrado" });
      }

      data.id_servicio = id_servicio;
      data.id_cliente = servicio.id_cliente;
      data.id_vehiculo = servicio.id_vehiculo;
    }

    if (descripcion !== undefined) data.descripcion = descripcion;

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ ok: false, msg: "No hay datos para actualizar" });
    }

    await update("historial_servicios", data, "id_historial", id);
    const item = await findOne("historial_servicios", "id_historial", id);

    res.json({ ok: true, msg: "Historial actualizado", item });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al actualizar historial", error });
  }
};

export const eliminarHistorial = async (req, res) => {
  try {
    const { id } = req.params;
    await remove("historial_servicios", "id_historial", id);
    res.json({ ok: true, msg: "Historial eliminado" });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al eliminar historial", error });
  }
};
