// utils/bcryptHelper.js

const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;

/**
 * Generate Password Hash
 */
const generateHash = async (password) => {
    try {
        return await bcrypt.hash(password, SALT_ROUNDS);
    } catch (error) {
        throw error;
    }
};

/**
 * Verify Password
 */
const verifyHash = async (password, hash) => {
    try {
        return await bcrypt.compare(password, hash);
    } catch (error) {
        throw error;
    }
};

module.exports = {
    generateHash,
    verifyHash
};