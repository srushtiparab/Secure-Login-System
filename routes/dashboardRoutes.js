// routes/dashboardRoutes.js

const express = require("express");
const router = express.Router();

// Controller
const dashboardController = require("../controllers/dashboardController");

// Authentication Middleware
const isAuthenticated = require("../middleware/authMiddleware");


// =============================
// Dashboard
// GET /dashboard
// =============================
router.get(
    "/dashboard",
    isAuthenticated,
    dashboardController.dashboard
);


// =============================
// User Profile
// GET /profile
// =============================
router.get(
    "/profile",
    isAuthenticated,
    dashboardController.profile
);

module.exports = router;