require("dotenv").config();
const express = require('express');
const connectDB = require("./src/config/db");
const mongoose = require('mongoose');
const authRoutes = require("./routes/authRoutes");
const adminRoutes=  require("./routes/adminRoutes");
const app = express();

// Middleware

app.use(express.json());

// connectDB

connectDB();


//routes 

app.use("/api/auth",authRoutes);
app.use("/api/auth",adminRoutes);

// Server Start
const PORT = process.env.PORT || 3000;

app.listen(PORT,()=> console.log(`Server is running on http://localhost:${PORT}`));