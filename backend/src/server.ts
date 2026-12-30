
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import authRoutes from "./routes/authRoute.js";
import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import leaveRoutes from "./routes/leaveRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import taskRatingRoutes from "./routes/taskRatingRoutes.js";
import { connectDB } from "./config/db.js";
import pool from "./config/db.js";

const app = express();
const PgSession = connectPgSimple(session);
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));
dotenv.config();

connectDB();

app.use(session({
    name: "connect.sid",

    store: new PgSession({
        pool,
        tableName: "user_sessions",
        createTableIfMissing: true
    }),

    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60,
        path: "/"
    }
}));
app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.originalUrl);
    console.log("HOST:", req.headers.host);
    console.log("COOKIE:", req.headers.cookie);

    next();
});
app.use('/api/auth', authRoutes);
app.use('/api', taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/task-ratings", taskRatingRoutes);


const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
});
