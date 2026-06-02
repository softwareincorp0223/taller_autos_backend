import { Router } from "express";
import {
  obtenerRemisiones,
  crearRemision,
  actualizarRemision,
  eliminarRemision,
} from "../controllers/remisiones.controller.js";
import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerRemisiones);
router.post("/", validarDemoLimit("remisiones"), crearRemision);
router.put("/:id", actualizarRemision);
router.delete("/:id", eliminarRemision);

export default router;
