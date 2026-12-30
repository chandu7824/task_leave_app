
import pool from "../config/db.js";


export const createUserService = async (
    username: string,
    passwordHash: string,
    fullName: string,
    email: string,
    doj: string,
    role: string
) => {

    const query = `
        INSERT INTO users (
            username,
            password_hash,
            full_name,
            email,
            doj,
            role
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING
            user_id,
            username,
            full_name,
            doj,
            email,
            role
    `;

    const result = await pool.query(query, [
        username,
        passwordHash,
        fullName,
        email,
        doj,
        role
    ]);

    return result.rows[0];
};


export const getUsersService = async () => {

    const query = `
        SELECT
            user_id,
            username,
            full_name,
            doj,
            email,
            role
        FROM users
        ORDER BY user_id DESC
    `;

    const result = await pool.query(query);

    return result.rows;
};


export const deleteUserService = async (userId: number) => {

    const query = `
        DELETE FROM users
        WHERE user_id = $1
        RETURNING user_id, username, full_name
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0] ?? null;
};
