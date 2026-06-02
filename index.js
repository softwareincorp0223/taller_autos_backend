import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import clientesRoutes from "./routes/clientes.routes.js";
import vehiculosRoutes from "./routes/vehiculos.routes.js";
import citasRoutes from "./routes/citas.routes.js";
import authRoutes from "./routes/auth.routes.js";
import usuariosRoutes from "./routes/usuarios.routes.js";
import serviciosRoutes from "./routes/servicios.routes.js";
import garantiasRoutes from "./routes/garantias.routes.js";
import remisionesRoutes from "./routes/remisiones.routes.js";
import historialRoutes from "./routes/historial.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/vehiculos", vehiculosRoutes);
app.use("/api/citas", citasRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/garantias", garantiasRoutes);
app.use("/api/remisiones", remisionesRoutes);
app.use("/api/historial", historialRoutes);

app.listen(PORT,()=>{
  console.log('Server on', PORT);
});
