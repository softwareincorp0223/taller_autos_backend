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
    await insert("vehiculos", req.body);

    res.json({
      ok: true,
      msg: "Vehiculo registrado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error,
    });
  }
};

export const actualizarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;

    await update(
      "vehiculos",
      req.body,
      "id_vehiculo",
      id
    );

    res.json({
      ok: true,
      msg: "Vehiculo actualizado",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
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