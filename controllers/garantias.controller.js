import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

export const obtenerGarantias = async (req, res) => {
  try {
    const garantias = await find("garantias g", {
      columns: `
        g.*,
        s.detalle_fallo,
        c.nombre AS cliente,
        v.marca,
        v.modelo,
        v.placas
      `,
      joins: [
        { type: "LEFT", table: "servicios s", on: "s.id_servicio = g.id_servicio" },
        { type: "LEFT", table: "clientes c", on: "c.id_cliente = s.id_cliente" },
        { type: "LEFT", table: "vehiculos v", on: "v.id_vehiculo = s.id_vehiculo" },
      ],
      orderBy: "g.id_garantia DESC",
    });

    res.json({ ok: true, garantias });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al obtener garantias", error });
  }
};

export const crearGarantia = async (req, res) => {
  try {
    const {
      id_servicio,
      detalle_garantia,
      fecha_inicio,
      fecha_fin,
      estado = "activa",
    } = req.body;

    if (!id_servicio || !detalle_garantia || !fecha_inicio || !fecha_fin) {
      return res.status(400).json({
        ok: false,
        msg: "Servicio, detalle, fecha inicio y fecha fin son obligatorios",
      });
    }

    const result = await insert("garantias", {
      id_servicio,
      detalle_garantia,
      fecha_inicio,
      fecha_fin,
      estado,
    });
    const garantia = await findOne("garantias", "id_garantia", result.insertId);

    res.status(201).json({ ok: true, msg: "Garantia registrada", garantia });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al registrar garantia", error });
  }
};

export const actualizarGarantia = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_servicio, detalle_garantia, fecha_inicio, fecha_fin, estado } = req.body;
    const data = {};

    if (id_servicio) data.id_servicio = id_servicio;
    if (detalle_garantia) data.detalle_garantia = detalle_garantia;
    if (fecha_inicio) data.fecha_inicio = fecha_inicio;
    if (fecha_fin) data.fecha_fin = fecha_fin;
    if (estado) data.estado = estado;

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ ok: false, msg: "No hay datos para actualizar" });
    }

    await update("garantias", data, "id_garantia", id);
    const garantia = await findOne("garantias", "id_garantia", id);

    res.json({ ok: true, msg: "Garantia actualizada", garantia });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al actualizar garantia", error });
  }
};

export const eliminarGarantia = async (req, res) => {
  try {
    const { id } = req.params;
    await remove("garantias", "id_garantia", id);
    res.json({ ok: true, msg: "Garantia eliminada" });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al eliminar garantia", error });
  }
};
