import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

export const obtenerRemisiones = async (req, res) => {
  try {
    const remisiones = await find("remisiones r", {
      columns: `
        r.*,
        s.detalle_fallo,
        c.nombre AS cliente,
        v.marca,
        v.modelo,
        v.placas
      `,
      joins: [
        { type: "LEFT", table: "servicios s", on: "s.id_servicio = r.id_servicio" },
        { type: "LEFT", table: "clientes c", on: "c.id_cliente = s.id_cliente" },
        { type: "LEFT", table: "vehiculos v", on: "v.id_vehiculo = s.id_vehiculo" },
      ],
      orderBy: "r.id_remision DESC",
    });

    res.json({ ok: true, remisiones });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al obtener remisiones", error });
  }
};

export const crearRemision = async (req, res) => {
  try {
    const {
      id_servicio,
      folio = null,
      subtotal = 0,
      total = 0,
      descripcion = null,
      condiciones_garantia = null,
    } = req.body;

    if (!id_servicio) {
      return res.status(400).json({ ok: false, msg: "El servicio es obligatorio" });
    }

    const result = await insert("remisiones", {
      id_servicio,
      folio: folio || null,
      subtotal: Number(subtotal || 0),
      total: Number(total || 0),
      descripcion,
      condiciones_garantia,
    });
    const remision = await findOne("remisiones", "id_remision", result.insertId);

    res.status(201).json({ ok: true, msg: "Remision registrada", remision });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al registrar remision", error });
  }
};

export const actualizarRemision = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_servicio, folio, subtotal, total, descripcion, condiciones_garantia } = req.body;
    const data = {};

    if (id_servicio) data.id_servicio = id_servicio;
    if (folio !== undefined) data.folio = folio || null;
    if (subtotal !== undefined) data.subtotal = Number(subtotal || 0);
    if (total !== undefined) data.total = Number(total || 0);
    if (descripcion !== undefined) data.descripcion = descripcion;
    if (condiciones_garantia !== undefined) data.condiciones_garantia = condiciones_garantia;

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ ok: false, msg: "No hay datos para actualizar" });
    }

    await update("remisiones", data, "id_remision", id);
    const remision = await findOne("remisiones", "id_remision", id);

    res.json({ ok: true, msg: "Remision actualizada", remision });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al actualizar remision", error });
  }
};

export const eliminarRemision = async (req, res) => {
  try {
    const { id } = req.params;
    await remove("remisiones", "id_remision", id);
    res.json({ ok: true, msg: "Remision eliminada" });
  } catch (error) {
    res.status(500).json({ ok: false, msg: "Error al eliminar remision", error });
  }
};
