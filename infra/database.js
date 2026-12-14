import { Pool } from "pg";

const database = new Pool({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  database: process.env.POSTGRES_DB,
  password: process.env.POSTGRES_PASSWORD,
  connectionTimeoutMillis: 5_000,
});

database.on("error", console.error);

export default database;
