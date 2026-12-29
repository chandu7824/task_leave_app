
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoute.js";
import { connectDB } from "./config/db.js";

const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
dotenv.config();

connectDB();

app.use('/api/auth', authRoutes)

const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
});
