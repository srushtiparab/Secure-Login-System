// services/otpService.js

const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

/**
 * Generate Secret
 */
const generateSecret = () => {

    return speakeasy.generateSecret({

        name: "Secure Login System"

    });

};

/**
 * Generate QR Code
 */
const generateQRCode = async (otpauth_url) => {

    try {

        return await QRCode.toDataURL(otpauth_url);

    } catch (error) {

        throw error;

    }

};

/**
 * Verify OTP
 */
const verifyOTP = (secret, token) => {

    return speakeasy.totp.verify({

        secret: secret,

        encoding: "base32",

        token: token,

        window: 1

    });

};

module.exports = {

    generateSecret,

    generateQRCode,

    verifyOTP

};