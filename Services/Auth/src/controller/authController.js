import bcrypt from "bcrypt";
import {
    findUserByEmail,
    createUser
} from "../model/userModel.js";

import jwt from "jsonwebtoken";
import { generateToken} from "../utils/generateToken.js";

export const signup = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });

        }

        const existingUser = await findUserByEmail(email);

        if (existingUser) {

            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await createUser(
            name,
            email,
            hashedPassword
        );

        return res.status(201).json({

            success: true,
            message: "User Registered Successfully",

            data: user

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,
            message: "Internal Server Error"

        });

    }

};
// Login

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            });

        }

        const user = await findUserByEmail(email);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {

            return res.status(401).json({
                success: false,
                message: "Invalid Credentials"
            });

        }

        const token = generateToken(user.id);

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

        console.log(error);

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