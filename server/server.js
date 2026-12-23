const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/student");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Register Student API
app.post("/api/students", async (req, res) => {
    try {
        const { studentId, name, email, phone, course } = req.body;

        const newStudent = new Student({
            studentId,
            name,
            email,
            phone,
            course
        });

        await newStudent.save();

        res.status(201).json({
            message: "Student Registered Successfully!",
            student: newStudent
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Student ID already exists!"
            });
        }

        res.status(500).json({
            message: "Error registering student",
            error: error.message
        });
    }
});

async function startServer() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is required to start the server");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
});