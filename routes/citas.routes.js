import { Router } from "express";

import {
  obtenerCitas,
  crearCita,
  actualizarCita,
  eliminarCita,
} from "../controllers/citas.controller.js";

import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerCitas);

router.post(
  "/",
  validarDemoLimit("citas"),
  crearCita
);

router.put("/:id", actualizarCita);

router.delete("/:id", eliminarCita);

export default router;