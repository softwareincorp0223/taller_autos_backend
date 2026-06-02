import { Router } from "express";
import {
  obtenerServicios,
  crearServicio,
  actualizarServicio,
  eliminarServicio,
} from "../controllers/servicios.controller.js";
import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerServicios);
router.post("/", validarDemoLimit("servicios"), crearServicio);
router.put("/:id", actualizarServicio);
router.delete("/:id", eliminarServicio);

export default router;
