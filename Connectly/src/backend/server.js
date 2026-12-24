import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/user.js";
import cors from "cors";
import bcrypt from "bcrypt";
import session from "express-session";
import jwt from "jsonwebtoken";
import authMiddleware from "./middlewares/Auth.js";

dotenv.config({ path: "../../.env" });

const app = express();

 

app.use(express.json());

const mongodb_url = process.env.MONGODB_URL;

const sessionOptions = {
  secret: "secret-key",
  resave: false,
  saveUninitialized: false,

  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
  },
}; 

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    console.log("User registered");

    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (err) {
    console.log("Registration error:", err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// Login
app.post("/api/login", async (req, res) => {


  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      message: "Login successful",
      token: token,
    });
  } catch (err) {
    console.log("Login error:", err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

app.get("/api/dashboard", authMiddleware, async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "Welcome to Connectly Dashboard",
        user: user
    });
});

// Connect MongoDB and start server
async function main() {
  try {
    if (!mongodb_url) {
      throw new Error("MONGODB_URL is missing from .env file");
    }

    await mongoose.connect(mongodb_url);

    console.log("Connected to MongoDB");

    app.listen(8080, () => {
      console.log("Backend is working on port 8080");
    });
  } catch (err) {
    console.log("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

main();
