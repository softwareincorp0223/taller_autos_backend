import { find } from "../helpers/dbHelpers.js";

const DEMO_LIMIT = 20;

const validarDemoLimit = (tabla) => {
  return async (req, res, next) => {
    try {
      const registros = await find(tabla);

      if (registros.length >= DEMO_LIMIT) {
        return res.status(403).json({
          ok: false,
          msg: "Limite demo alcanzado. Hay que contratar la version full para agregar mas registros.",
          limit: DEMO_LIMIT,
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
