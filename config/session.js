// config/session.js

const session = require("express-session");

const sessionConfig = session({
    name: "secure_login_sid",

    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    cookie: {
        maxAge: 1000 * 60 * 60, // 1 Hour

        httpOnly: true,

        secure: false, // Set true when using HTTPS

        sameSite: "strict"
    }
});

module.exports = sessionConfig;