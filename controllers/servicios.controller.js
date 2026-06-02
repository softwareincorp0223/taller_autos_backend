import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

const normalizeDateTime = (value) => {
  if (!value) return null;
  return value.replace("T", " ");
};

export const obtenerServicios = async (req, res) => {
  try {
    const servicios = await find("servicios s", {
      columns: `
        s.id_servicio,
        s.id_cliente,
        s.id_vehiculo,
        s.id_cita,
        s.detalle_fallo,
        s.diagnostico,
        s.servicio_realizado,
        s.costo,
        s.estado,
        s.garantia_activa,
        s.fecha_inicio,
        s.fecha_termino,
        c.nombre AS cliente,
        v.marca,
        v.modelo,
        v.placas,
        ci.fecha AS fecha_cita,
        ci.hora AS hora_cita
      `,
      joins: [
        {
          type: "LEFT",
          table: "clientes c",
          on: "c.id_cliente = s.id_cliente",
        },
        {
          type: "LEFT",
          table: "vehiculos v",
          on: "v.id_vehiculo = s.id_vehiculo",
        },
        {
          type: "LEFT",
          table: "citas ci",
          on: "ci.id_cita = s.id_cita",
        },
      ],
      orderBy: "s.id_servicio DESC",
    });

    res.json({
      ok: true,
      servicios,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al obtener servicios",
      error,
    });
  }
};

export const crearServicio = async (req, res) => {
  try {
    const {
      id_cliente,
      id_vehiculo,
      id_cita = null,
      detalle_fallo,
      diagnostico = null,
      servicio_realizado = null,
      costo = 0,
      estado = "pendiente",
      garantia_activa = 1,
      fecha_termino = null,
    } = req.body;

    if (!id_cliente || !id_vehiculo || !detalle_fallo) {
      return res.status(400).json({
        ok: false,
        msg: "Cliente, vehiculo y detalle del fallo son obligatorios",
      });
    }

    const result = await insert("servicios", {
      id_cliente,
      id_vehiculo,
      id_cita: id_cita || null,
      detalle_fallo,
      diagnostico,
      servicio_realizado,
      costo: Number(costo || 0),
      estado,
      garantia_activa: Number(garantia_activa),
      fecha_termino: normalizeDateTime(fecha_termino),
    });

    const servicio = await findOne("servicios", "id_servicio", result.insertId);

    res.status(201).json({
      ok: true,
      msg: "Servicio registrado",
      servicio,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al registrar servicio",
      error,
    });
  }
};

export const actualizarServicio = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      id_cliente,
      id_vehiculo,
      id_cita,
      detalle_fallo,
      diagnostico,
      servicio_realizado,
      costo,
      estado,
      garantia_activa,
      fecha_termino,
    } = req.body;

    const data = {};

    if (id_cliente) data.id_cliente = id_cliente;
    if (id_vehiculo) data.id_vehiculo = id_vehiculo;
    if (id_cita !== undefined) data.id_cita = id_cita || null;
    if (detalle_fallo) data.detalle_fallo = detalle_fallo;
    if (diagnostico !== undefined) data.diagnostico = diagnostico;
    if (servicio_realizado !== undefined) data.servicio_realizado = servicio_realizado;
    if (costo !== undefined) data.costo = Number(costo || 0);
    if (estado) data.estado = estado;
    if (garantia_activa !== undefined) data.garantia_activa = Number(garantia_activa);
    if (fecha_termino !== undefined) data.fecha_termino = normalizeDateTime(fecha_termino);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay datos para actualizar",
      });
    }

    await update("servicios", data, "id_servicio", id);
    const servicio = await findOne("servicios", "id_servicio", id);

    res.json({
      ok: true,
      msg: "Servicio actualizado",
      servicio,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al actualizar servicio",
      error,
    });
  }
};

export const eliminarServicio = async (req, res) => {
  try {
    const { id } = req.params;

    await remove("servicios", "id_servicio", id);

    res.json({
      ok: true,
      msg: "Servicio eliminado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al eliminar servicio",
      error,
    });
  }
};
