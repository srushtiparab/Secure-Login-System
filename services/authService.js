// services/authService.js

const User = require("../models/userModel");
const PasswordService = require("./passwordService");

/**
 * Register a new user
 */
const registerUser = async (name, email, password) => {

    // Check existing user
    const existingUser = await User.findUserByEmail(email);

    if (existingUser) {
        throw new Error("Email already exists");
    }

    // Hash password
    const hashedPassword = await PasswordService.hashPassword(password);

    // Save user
    const newUser = await User.createUser(
        name,
        email,
        hashedPassword
    );

    return newUser;
};

/**
 * Authenticate Login
 */
const loginUser = async (email, password) => {

    const user = await User.findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid Email or Password");
    }

    const passwordMatched = await PasswordService.comparePassword(
        password,
        user.password
    );

    if (!passwordMatched) {
        throw new Error("Invalid Email or Password");
    }

    return user;
};

module.exports = {

    registerUser,

    loginUser

};