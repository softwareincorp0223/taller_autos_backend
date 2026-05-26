import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "taller_demo",
});

db.connect((err) => {
  if (err) {
    console.log("Error DB:", err);
    return;
  }

  console.log("MySQL conectado");
});

export default db;