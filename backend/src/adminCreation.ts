
import pool from "./config/db.js";
import bcrypt from 'bcrypt';

const createAdmin = async () => {
    try {
        const username = "Admin123";
        const password = "admin@123";
        const fullName = "Chandu";
        const role = "Admin";

        const existingUser = await pool.query(`select user_id from users where username = $1`, [username]);

        if(existingUser.rows.length > 0){
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(`insert into users (username, password_hash, full_name, role) values ($1, $2, $3, $4) returning user_id`,
            [username, hashedPassword, fullName, role]
        );

        console.log(`Admin created successfully with user id: ${result.rows[0].user_id}`)
    } catch (error) {
        console.log(`Unable to create admin ${error}`)
    } finally {
        await pool.end();
    }
}

createAdmin();