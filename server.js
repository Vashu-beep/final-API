import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import studentRoute from "./routes/studentRoute.js";

dotenv.config();
const app = express();

app.use(express.json()); // Body parser

// Routes
app.use("/api/student", studentRoute);

// DB Connection
connectDB();

// Server Start
app.listen(process.env.PORT, () => {
    console.log(` Server running on port ${process.env.PORT}`);
});
