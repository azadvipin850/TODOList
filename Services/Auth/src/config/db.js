import pkg from "pg";
import dotenv from "dotenv";

dotenv.config("./.env");

const { Pool } = pkg;
const url=process.env.DATABASE_URL || "postgresql://neondb_owner";
console.log("Database URL:", url);
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});

export default pool;