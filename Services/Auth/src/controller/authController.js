import bcrypt from "bcrypt";
import {
    findUserByEmail,
    createUser
} from "../model/userModel.js";

import jwt from "jsonwebtoken";
import { generateToken} from "../utils/generateToken.js";

export const signup = async (req, res) => {
    try {
        console.log("========== SIGNUP REQUEST ==========");
        console.log("Request Body:", req.body);

        const { name, email, password } = req.body;

        console.log("Extracted Data:", {
            name,
            email,
            password: password ? "Provided" : "Not Provided"
        });

        if (!name || !email || !password) {
            console.log("Validation Failed: Missing required fields");

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        console.log("Checking if user already exists...");

        const existingUser = await findUserByEmail(email);

        console.log("Existing User:", existingUser);

        if (existingUser) {
            console.log("Signup Failed: Email already exists");

            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        console.log("Hashing password...");

        const hashedPassword = await bcrypt.hash(password, 10);

        console.log("Password hashed successfully");

        console.log("Creating new user...");

        const user = await createUser(
            name,
            email,
            hashedPassword
        );

        console.log("User created successfully:", user);

        console.log("Sending success response");

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            data: user
        });

    } catch (error) {
        console.error("Signup Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


// Login

export const login = async (req, res) => {
    try {
        console.log("========== LOGIN REQUEST ==========");
        console.log("Request Body:", req.body);

        const { email, password } = req.body;

        console.log("Extracted Data:", {
            email,
            password: password ? "Provided" : "Not Provided"
        });

        if (!email || !password) {
            console.log("Validation Failed: Email or Password missing");

            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            });
        }

        console.log("Searching for user with email:", email);

        const user = await findUserByEmail(email);

        console.log("Database Result:", user);

        if (!user) {
            console.log("Login Failed: User not found");

            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("Comparing passwords...");

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        console.log("Password Match:", isPasswordCorrect);

        if (!isPasswordCorrect) {
            console.log("Login Failed: Invalid password");

            return res.status(401).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        console.log("Generating JWT token...");

        const token = generateToken(user.id);

        console.log("Token generated successfully");

        console.log("Sending login response");

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export const getProfile = async (req, res) => {

    return res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        user: req.user
    });

};
