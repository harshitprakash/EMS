require("dotenv").config();
const express = require('express');
const connectDB = require("./src/config/db");
const mongoose = require('mongoose');
const authRoutes = require("./routes/authRoutes"); //authRoutes cal
const adminRoutes=  require("./routes/adminRoutes"); //adminRoutes cal
const userRoutes = require("./routes/userRoutes"); //userRoutes call
const app = express();

// Middleware

app.use(express.json());

// connectDB

connectDB();


//routes 

app.use("/api/auth",authRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/user",userRoutes);

// Server Start
const PORT = process.env.PORT || 3000;

app.listen(PORT,()=> console.log(`Server is running on http://localhost:${PORT}`));