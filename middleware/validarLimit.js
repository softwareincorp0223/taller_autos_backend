import { find } from "../helpers/dbHelpers.js";

const validarDemoLimit = (tabla) => {
  return async (req, res, next) => {
    try {
      const registros = await find(tabla);

      if (registros.length >= 20) {
        return res.status(403).json({
          ok: false,
          msg: "Limite DEMO alcanzado. Actualiza a PREMIUM.",
        });
      }

      next();
    } catch (error) {
      res.status(500).json({
        ok: false,
        error,
      });
    }
  };
};

export default validarDemoLimit;