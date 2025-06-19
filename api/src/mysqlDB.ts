import mysql, { Pool } from "mysql2/promise";

let pool: Pool;
export const connect = async () => {
  pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Dariya2012",
    database: "Messenger"
  });
};

export const disconnect = async () => {
  await pool.end();
};

export const getDb = () => pool;