// utils/logger.js

/**
 * Success Log
 */
const success = (message) => {

    console.log(
        `[SUCCESS] ${new Date().toLocaleString()} - ${message}`
    );

};

/**
 * Error Log
 */
const error = (message) => {

    console.error(
        `[ERROR] ${new Date().toLocaleString()} - ${message}`
    );

};

/**
 * Warning Log
 */
const warning = (message) => {

    console.warn(
        `[WARNING] ${new Date().toLocaleString()} - ${message}`
    );

};

/**
 * Info Log
 */
const info = (message) => {

    console.info(
        `[INFO] ${new Date().toLocaleString()} - ${message}`
    );

};

module.exports = {

    success,

    error,

    warning,

    info

};