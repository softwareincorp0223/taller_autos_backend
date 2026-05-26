import { Router } from "express";

import {
  obtenerVehiculos,
  crearVehiculo,
  actualizarVehiculo,
  eliminarVehiculo,
} from "../controllers/vehiculos.controller.js";

import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerVehiculos);

router.post(
  "/",
  validarDemoLimit("vehiculos"),
  crearVehiculo
);

router.put("/:id", actualizarVehiculo);

router.delete("/:id", eliminarVehiculo);

export default router;