
import {Pool} from 'pg';
import dotenv from 'dotenv'

dotenv.config();

const pool = new Pool({
    host : process.env.PGHOST,
    port : Number(process.env.PGPORT),
    database : process.env.PGDB,
    user: process.env.PGUSER,
    password: process.env.PGPSWD,
})

pool.on("error", (error) => {
    console.log(`Unexpected postgres pool error: ${error}`);
});

export const connectDB = async() => {
    try {

        const result = await pool.query("select now()");

        console.log("PostgreSQL connected successfully");
        console.log(`Database server time: ${result.rows[0].now}` )
    } catch (error) {
        console.error(`PostgreSQL connection failed: ${error}`)
        process.exit(1);
    }
}

export default pool;