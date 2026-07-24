import pool from "../config/db.js";

export const createUsersTable = async () => {
    const query = `
        CREATE TABLE IF NOT EXISTS users (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    try {
        await pool.query(query);
        console.log("Users table is ready.");
    } catch (error) {
        console.error("Error creating users table:", error.message);
    }
};

export const findUserByEmail = async (email) => {
    const query = `
        SELECT * FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

export const createUser = async (name, email, password) => {

    const query = `
        INSERT INTO users(name,email,password)
        VALUES($1,$2,$3)
        RETURNING id,name,email,created_at;
    `;

    const result = await pool.query(query, [
        name,
        email,
        password
    ]);

    return result.rows[0];
};