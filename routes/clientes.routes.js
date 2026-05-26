import { Router } from "express";

import {
  obtenerClientes,
  obtenerCliente,
  crearCliente,
  actualizarCliente,
  eliminarCliente,
} from "../controllers/clientes.controller.js";

import validarDemoLimit from "../middleware/validarLimit.js";

const router = Router();

router.get("/", obtenerClientes);

router.get("/:id", obtenerCliente);

router.post(
  "/",
  validarDemoLimit("clientes"),
  crearCliente
);

router.put("/:id", actualizarCliente);

router.delete("/:id", eliminarCliente);

export default router;