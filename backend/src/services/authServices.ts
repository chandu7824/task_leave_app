
import pool from "../config/db.js";
import bcrypt from "bcrypt";

interface LoginCredentials {
    userName : string;
    password : string;
};

export const loginService = async({userName, password} : LoginCredentials) => {

    try {
        
        const userExists = await pool.query(`select user_id, username, password_hash, role from users where username = $1`, [userName]);

        if(userExists.rows.length < 1){
            return {
                success: false,
                message: "User does not exist with this credentials"
            }
        }

        const hashedPassword = userExists.rows[0].password_hash;

        const validUser = await bcrypt.compare(password, hashedPassword);

        if(!validUser){
            return {
                success: false,
                message: "Invalid Password. Please try again"
            }
        }

        return {
            success: true,
            message: "User logged in successfully",
            user: {
                userId: userExists.rows[0].user_id,
                username: userExists.rows[0].username,
                role: userExists.rows[0].role
            }
        }
    } catch (error) {
        return {
            success: false,
            message: error
        }
    }
}