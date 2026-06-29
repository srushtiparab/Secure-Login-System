// controllers/dashboardController.js

// ==============================
// Dashboard
// ==============================
exports.dashboard = (req, res) => {

    // User must be logged in
    if (!req.session.user) {

        return res.status(401).json({
            success: false,
            message: "Unauthorized Access"
        });

    }

    res.status(200).json({

        success: true,

        message: "Welcome to Secure Dashboard",

        user: req.session.user

    });

};

// ==============================
// User Profile
// ==============================
exports.profile = (req, res) => {

    if (!req.session.user) {

        return res.status(401).json({

            success: false,

            message: "Unauthorized"

        });

    }

    res.status(200).json({

        success: true,

        profile: {

            id: req.session.user.id,

            name: req.session.user.name,

            email: req.session.user.email

        }

    });

};