import { Router } from "express";
import {
  obtenerHistorial,
  crearHistorial,
  actualizarHistorial,
  eliminarHistorial,
} from "../controllers/historial.controller.js";
import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerHistorial);
router.post("/", validarDemoLimit("historial_servicios"), crearHistorial);
router.put("/:id", actualizarHistorial);
router.delete("/:id", eliminarHistorial);

export default router;
