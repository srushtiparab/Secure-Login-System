// middleware/authMiddleware.js

const isAuthenticated = (req, res, next) => {

    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Access Denied. Please login first."
        });
    }

    next();
};

module.exports = isAuthenticated;