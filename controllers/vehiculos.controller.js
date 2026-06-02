import {
  find,
  findOne,
  insert,
  update,
  remove,
} from "../helpers/dbHelpers.js";

export const obtenerVehiculos = async (req, res) => {
  try {
    const vehiculos = await find("vehiculos v", {
      columns: `
        v.*,
        c.nombre AS cliente
      `,
      joins: [
        {
          type: "LEFT",
          table: "clientes c",
          on: "c.id_cliente = v.id_cliente",
        },
      ],
      orderBy: "v.id_vehiculo DESC",
    });

    res.json({
      ok: true,
      vehiculos,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const crearVehiculo = async (req, res) => {
  try {
    const {
      id_cliente,
      marca,
      modelo,
      anio = null,
      color = null,
      placas = null,
      numero_serie = null,
      activo = 1,
    } = req.body;

    if (!id_cliente || !marca || !modelo) {
      return res.status(400).json({
        ok: false,
        msg: "Cliente, marca y modelo son obligatorios",
      });
    }

    const result = await insert("vehiculos", {
      id_cliente,
      marca,
      modelo,
      anio: anio || null,
      color,
      placas,
      numero_serie,
      activo: Number(activo),
    });

    const vehiculo = await findOne("vehiculos", "id_vehiculo", result.insertId);

    res.status(201).json({
      ok: true,
      msg: "Vehiculo registrado",
      vehiculo,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al registrar vehiculo",
      error,
    });
  }
};

export const actualizarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      id_cliente,
      marca,
      modelo,
      anio,
      color,
      placas,
      numero_serie,
      activo,
    } = req.body;

    const data = {};

    if (id_cliente) data.id_cliente = id_cliente;
    if (marca) data.marca = marca;
    if (modelo) data.modelo = modelo;
    if (anio !== undefined) data.anio = anio || null;
    if (color !== undefined) data.color = color;
    if (placas !== undefined) data.placas = placas;
    if (numero_serie !== undefined) data.numero_serie = numero_serie;
    if (activo !== undefined) data.activo = Number(activo);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay datos para actualizar",
      });
    }

    await update(
      "vehiculos",
      data,
      "id_vehiculo",
      id
    );

    const vehiculo = await findOne("vehiculos", "id_vehiculo", id);

    res.json({
      ok: true,
      msg: "Vehiculo actualizado",
      vehiculo,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Error al actualizar vehiculo",
      error,
    });
  }
};

export const eliminarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;

    await remove(
      "vehiculos",
      "id_vehiculo",
      id
    );

    res.json({
      ok: true,
      msg: "Vehiculo eliminado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};
