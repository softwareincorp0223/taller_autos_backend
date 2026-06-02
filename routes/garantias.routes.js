import { Router } from "express";
import {
  obtenerGarantias,
  crearGarantia,
  actualizarGarantia,
  eliminarGarantia,
} from "../controllers/garantias.controller.js";
import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerGarantias);
router.post("/", validarDemoLimit("garantias"), crearGarantia);
router.put("/:id", actualizarGarantia);
router.delete("/:id", eliminarGarantia);

export default router;
