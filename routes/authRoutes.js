// routes/authRoutes.js

const express = require("express");
const router = express.Router();

// Controllers
const authController = require("../controllers/authController");

// Validation Middleware
const {
    registerValidation,
    loginValidation,
    validate
} = require("../middleware/validation");


// =============================
// Register User
// POST /register
// =============================
router.post(
    "/register",
    registerValidation,
    validate,
    authController.register
);


// =============================
// Login User
// POST /login
// =============================
router.post(
    "/login",
    loginValidation,
    validate,
    authController.login
);


// =============================
// Logout User
// GET /logout
// =============================
router.get(
    "/logout",
    authController.logout
);

module.exports = router;