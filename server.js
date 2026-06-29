// ==========================================
// Secure Login System
// server.js (Part 1)
// ==========================================

require("dotenv").config();

const express = require("express");
const path = require("path");
const helmet = require("helmet");

const sessionConfig = require("./config/session");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const errorHandler = require("./middleware/errorHandler");

// Initialize Database
require("./config/db");

const app = express();

const PORT = process.env.PORT || 3000;

// ==========================================
// Security Middleware
// ==========================================

app.use(helmet());

// ==========================================
// Body Parser
// ==========================================

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

// ==========================================
// Session Middleware
// ==========================================

app.use(sessionConfig);

// ==========================================
// Static Files
// ==========================================

// CSS
app.use("/css",
    express.static(path.join(__dirname, "public/css"))
);

// JavaScript
app.use("/js",
    express.static(path.join(__dirname, "public/js"))
);

// Images
app.use("/images",
    express.static(path.join(__dirname, "public/images"))
);

// ==========================================
// Routes
// ==========================================

app.use(authRoutes);

app.use(dashboardRoutes);

// ==========================================
// Home Page
// ==========================================

app.get("/", (req, res) => {

    if (req.session.user) {

        return res.redirect("/dashboard");

    }

    res.sendFile(
        path.join(__dirname, "views", "login.html")
    );

});

// ==========================================
// Register Page
// ==========================================

app.get("/register", (req, res) => {

    res.sendFile(
        path.join(__dirname, "views", "register.html")
    );

});

// ==========================================
// Login Page
// ==========================================

app.get("/login", (req, res) => {

    if (req.session.user) {

        return res.redirect("/dashboard");

    }

    res.sendFile(
        path.join(__dirname, "views", "login.html")
    );

});

// ==========================================
// Dashboard Page
// ==========================================

app.get("/dashboard", (req, res) => {

    if (!req.session.user) {

        return res.redirect("/login");

    }

    res.sendFile(
        path.join(__dirname, "views", "dashboard.html")
    );

});

// ==========================================
// Logout Route
// ==========================================

app.get("/logout", (req, res) => {

    req.session.destroy((err) => {

        if (err) {

            console.error("Logout Error:", err);

            return res.status(500).send("Logout Failed");

        }

        res.clearCookie("secure_login_sid");

        res.redirect("/login");

    });

});

// ==========================================
// Protected API Route
// ==========================================

app.get("/api/user", (req, res) => {

    if (!req.session.user) {

        return res.status(401).json({

            success: false,

            message: "Unauthorized"

        });

    }

    res.json({

        success: true,

        user: req.session.user

    });

});

// ==========================================
// 404 Page
// ==========================================

app.use((req, res) => {

    res.status(404).sendFile(

        path.join(__dirname, "views", "404.html")

    );

});

// ==========================================
// Global Error Handler
// ==========================================

app.use(errorHandler);

// ==========================================
// Start Server
// ==========================================

app.listen(PORT, () => {

    console.log("====================================");

    console.log(" Secure Login System Started");

    console.log("====================================");

    console.log(` Server Running On : http://localhost:${PORT}`);

    console.log(` Environment       : ${process.env.NODE_ENV || "development"}`);

    console.log(" SQLite Connected");

    console.log(" Session Enabled");

    console.log("====================================");

});