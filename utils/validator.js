// utils/validator.js

/**
 * Validate Email
 */
const isValidEmail = (email) => {

    const emailRegex =
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    return emailRegex.test(email);

};

/**
 * Validate Password
 * Minimum:
 * - 8 characters
 * - One uppercase
 * - One lowercase
 * - One number
 * - One special character
 */
const isStrongPassword = (password) => {

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    return passwordRegex.test(password);

};

/**
 * Remove unwanted spaces
 */
const sanitizeInput = (input) => {

    return input.trim();

};

module.exports = {

    isValidEmail,

    isStrongPassword,

    sanitizeInput

};