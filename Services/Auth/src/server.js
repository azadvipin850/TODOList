import express, { urlencoded } from "express";
import dotenv from "dotenv";
import pool from "./config/db.js";
import { createUsersTable } from "./model/userModel.js";
import authRoutes from "./routes/authroutes.js";
dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(urlencoded({ extended: true }));
// Routes

app.use("/api/v1",authRoutes);

// Database connection

const connectDB= async()=>{
    try{
        const result = await pool.query("SELECT NOW()");

        console.log("Database Connected");
        console.log("Database Time:", result.rows[0].now);
         // Enable UUID generation
        await pool.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);

        // Create users table
        await createUsersTable();
    }
    catch(err){
        console.log(err);
    }
}
connectDB();



app.get("/",(req,res)=>{
    return res.json({
        success:true,
        message:"Welcome to the Auth Service"
    })
})

// Start the server

app.listen(PORT,()=>{
    console.log(`Server vipin is running on port ${PORT}`);
})
