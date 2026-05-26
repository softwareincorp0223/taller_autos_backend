import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

export const obtenerCitas = async (req, res) => {
  try {
    const citas = await find("citas ci", {
      columns: `
        ci.id_cita,
        ci.id_cliente,
        ci.id_vehiculo,
        ci.fecha,
        ci.hora,
        ci.tipo_ingreso,
        ci.estado,
        ci.observaciones,
        ci.recordatorio_enviado,
        ci.whatsapp_enviado,
        ci.fecha_registro,
        c.nombre AS cliente,
        v.marca,
        v.modelo,
        v.placas
      `,
      joins: [
        {
          table: "clientes c",
          on: "c.id_cliente = ci.id_cliente",
        },
        {
          table: "vehiculos v",
          on: "v.id_vehiculo = ci.id_vehiculo",
        },
      ],
      orderBy: "ci.fecha DESC",
    });

    res.json({
      ok: true,
      citas,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const crearCita = async (req, res) => {
  try {
    const {
      id_cliente,
      id_vehiculo,
      fecha,
      hora,
      tipo_ingreso = "cita",
      estado = "pendiente",
      observaciones = null,
    } = req.body;

    if (!id_cliente || !id_vehiculo || !fecha || !hora) {
      return res.status(400).json({
        ok: false,
        msg: "Cliente, vehiculo, fecha y hora son obligatorios",
      });
    }

    const result = await insert("citas", {
      id_cliente,
      id_vehiculo,
      fecha,
      hora,
      tipo_ingreso,
      estado,
      observaciones,
    });

    const cita = await findOne("citas", "id_cita", result.insertId);

    res.status(201).json({
      ok: true,
      msg: "Cita registrada",
      cita,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const actualizarCita = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      id_cliente,
      id_vehiculo,
      fecha,
      hora,
      tipo_ingreso,
      estado,
      observaciones,
      recordatorio_enviado,
      whatsapp_enviado,
    } = req.body;

    const data = {};

    if (id_cliente) data.id_cliente = id_cliente;
    if (id_vehiculo) data.id_vehiculo = id_vehiculo;
    if (fecha) data.fecha = fecha;
    if (hora) data.hora = hora;
    if (tipo_ingreso) data.tipo_ingreso = tipo_ingreso;
    if (estado) data.estado = estado;
    if (observaciones !== undefined) data.observaciones = observaciones;
    if (recordatorio_enviado !== undefined) data.recordatorio_enviado = Number(recordatorio_enviado);
    if (whatsapp_enviado !== undefined) data.whatsapp_enviado = Number(whatsapp_enviado);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay datos para actualizar",
      });
    }

    await update(
      "citas",
      data,
      "id_cita",
      id
    );

    const cita = await findOne("citas", "id_cita", id);

    res.json({
      ok: true,
      msg: "Cita actualizada",
      cita,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const eliminarCita = async (req, res) => {
  try {
    const { id } = req.params;

    await remove(
      "citas",
      "id_cita",
      id
    );

    res.json({
      ok: true,
      msg: "Cita eliminada",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};
