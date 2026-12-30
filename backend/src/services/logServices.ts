
import pool from "../config/db.js";

interface logDetails {
    userId : number,
    action : string,
    description: string
}

export const createLog = async ({
    userId, action, description
} : logDetails) => {
    try {
        
        await pool.query(`insert into activity_logs (user_id, action, description) values ($1, $2, $3)`, 
            [userId, action, description]);

        
    } catch (error) {
        console.error("Unable to create the log: ", error);
        throw error;
    }
}