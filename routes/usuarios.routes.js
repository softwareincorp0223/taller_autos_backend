import { Router } from "express";
import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from "../controllers/usuarios.controller.js";
import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerUsuarios);
router.post("/", validarDemoLimit("usuarios"), crearUsuario);
router.put("/:id", actualizarUsuario);
router.delete("/:id", eliminarUsuario);

export default router;
