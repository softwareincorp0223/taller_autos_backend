
import db from '../config/db.js';

export const find = (table, options = {}) => {
  const {
    columns = "*",
    joins = [],
    where = {},
    groupBy,
    orderBy,
    limit,
    offset,
  } = options;

  return new Promise((resolve, reject) => {
    let sql = `SELECT ${columns} FROM ${table}`;
    const values = [];

    /* =====================
       JOINS
    ===================== */
    joins.forEach((join) => {
      const {
        type = "LEFT",
        table,
        on,
      } = join;

      sql += ` ${type.toUpperCase()} JOIN ${table} ON ${on}`;
    });

    /* =====================
       WHERE
    ===================== */
    const whereKeys = Object.keys(where);

    if (whereKeys.length > 0) {
      const conditions = whereKeys.map((key) => {
        values.push(where[key]);
        return `${key} = ?`;
      });

      sql += ` WHERE ${conditions.join(" AND ")}`;
    }

    /* =====================
       GROUP BY
    ===================== */
    if (groupBy) {
      sql += ` GROUP BY ${groupBy}`;
    }

    /* =====================
       ORDER BY
    ===================== */
    if (orderBy) {
      sql += ` ORDER BY ${orderBy}`;
    }

    /* =====================
       LIMIT / OFFSET
    ===================== */
    if (limit) {
      sql += ` LIMIT ${limit}`;
    }

    if (offset) {
      sql += ` OFFSET ${offset}`;
    }

    db.query(sql, values, (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
};


export const findOne = (table, field, value) => {
  return new Promise((resolve,reject)=>{
    db.query(`SELECT * FROM ${table} WHERE ${field}=?`,[value],
      (err,res)=> err?reject(err):resolve(res[0]));
  });
};

export const insert = (table,data)=>{
  return new Promise((resolve,reject)=>{
    db.query(`INSERT INTO ${table} SET ?`,data,
      (err,res)=> err?reject(err):resolve(res));
  });
};

export const update = (table,data,field,value)=>{
  return new Promise((resolve,reject)=>{
    db.query(`UPDATE ${table} SET ? WHERE ${field}=?`,
      [data,value],(err,res)=> err?reject(err):resolve(res));
  });
};

export const remove = (table,field,value)=>{
  return new Promise((resolve,reject)=>{
    db.query(`DELETE FROM ${table} WHERE ${field}=?`,
      [value],(err,res)=> err?reject(err):resolve(res));
  });
};

/**
 * find()
 * --------------------------------------------------
 * Función genérica para consultas SELECT con soporte
 * escalable para JOINs, filtros y paginación.
 *
 * =====================
 * USO BÁSICO
 * =====================
 *
 * // SELECT * FROM usuarios
 * await find("usuarios");
 *
 *
 * =====================
 * COLUMNAS ESPECÍFICAS
 * =====================
 *
 * // SELECT usuario_id, nombre FROM usuarios
 * await find("usuarios", {
 *   columns: "usuario_id, nombre"
 * });
 *
 *
 * =====================
 * WHERE SIMPLE
 * =====================
 *
 * // SELECT * FROM clientes WHERE activo = 1
 * await find("clientes", {
 *   where: { activo: 1 }
 * });
 *
 *
 * =====================
 * LEFT JOIN
 * =====================
 *
 * // Clientes con datos de usuario
 * // SELECT c.cliente_id, u.nombre, u.correo
 * // FROM clientes c
 * // LEFT JOIN usuarios u ON u.usuario_id = c.usuario_sid
 *
 * await find("clientes c", {
 *   columns: `
 *     c.cliente_id,
 *     u.nombre,
 *     u.correo
 *   `,
 *   joins: [
 *     {
 *       type: "LEFT",
 *       table: "usuarios u",
 *       on: "u.usuario_id = c.usuario_sid"
 *     }
 *   ]
 * });
 *
 *
 * =====================
 * JOIN + WHERE
 * =====================
 *
 * // Mascotas activas por cliente
 * await find("mascotas m", {
 *   joins: [
 *     {
 *       table: "clientes c",
 *       on: "c.cliente_id = m.cliente_id"
 *     }
 *   ],
 *   where: {
 *     "c.activo": 1
 *   }
 * });
 *
 *
 * =====================
 * ORDER BY
 * =====================
 *
 * // Mascotas ordenadas por fecha de ingreso
 * await find("mascotas", {
 *   orderBy: "fecha_ingreso DESC"
 * });
 *
 *
 * =====================
 * LIMIT / OFFSET
 * =====================
 *
 * // Paginación
 * await find("clientes", {
 *   limit: 10,
 *   offset: 20
 * });
 *
 *
 * =====================
 * COMBINADO (REAL)
 * =====================
 *
 * // Mascotas activas, con cliente, ordenadas y paginadas
 * await find("mascotas m", {
 *   columns: `
 *     m.mascota_id,
 *     m.nombre,
 *     c.nombre AS cliente
 *   `,
 *   joins: [
 *     {
 *       type: "LEFT",
 *       table: "clientes c",
 *       on: "c.cliente_id = m.cliente_id"
 *     }
 *   ],
 *   where: {
 *     "c.activo": 1
 *   },
 *   orderBy: "m.fecha_ingreso DESC",
 *   limit: 10
 * });
 *
 *
 * =====================
 * SIGUIENTE NIVEL (A FUTURO)
 * =====================
 *
 * - WHERE con LIKE
 * - WHERE con IN (...)
 * - WHERE con BETWEEN
 * - OR conditions
 * - GROUP BY / HAVING
 * - Soft delete automático (activo = 1)
 *
 * --------------------------------------------------
 */
