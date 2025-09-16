import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",     // your MySQL server
  user: "root",          // your MySQL username
  password: "aswath2006",  // your MySQL password
  database: "fra_atlas", // your DB name
});
