// controllers/authController.js

const User = require("../models/userModel");
const PasswordService = require("../services/passwordService");

// ==============================
// Register User
// ==============================
exports.register = async (req, res) => {
    try {

        const { name, email, password, confirmPassword } = req.body;

        // Check empty fields
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Password Match
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match."
            });
        }

        // Check Existing User
        const existingUser = await User.findUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });
        }

        // Hash Password
        const hashedPassword = await PasswordService.hashPassword(password);

        // Save User
        await User.createUser(name, email, hashedPassword);

        res.status(201).json({
            success: true,
            message: "Registration Successful."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

// ==============================
// Login User
// ==============================
exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });
        }

        // Find User
        const user = await User.findUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password."
            });
        }

        // Compare Password
        const isMatch = await PasswordService.comparePassword(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password."
            });
        }

        // Create Session
        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email
        };

        res.status(200).json({
            success: true,
            message: "Login Successful",
            user: req.session.user
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

// ==============================
// Logout User
// ==============================
exports.logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Logout Failed"
            });
        }

        res.clearCookie("secure_login_sid");

        res.json({
            success: true,
            message: "Logout Successful"
        });

    });

};