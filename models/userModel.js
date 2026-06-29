// models/userModel.js

const db = require("../config/db");

// ==========================================
// Create New User
// ==========================================
const createUser = (name, email, password) => {

    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO users (name, email, password)
            VALUES (?, ?, ?)
        `;

        db.run(sql, [name, email, password], function (err) {

            if (err) {
                return reject(err);
            }

            resolve({
                id: this.lastID,
                name,
                email
            });

        });

    });

};

// ==========================================
// Find User By Email
// ==========================================
const findUserByEmail = (email) => {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT *
            FROM users
            WHERE email = ?
        `;

        db.get(sql, [email], (err, row) => {

            if (err) {
                return reject(err);
            }

            resolve(row);

        });

    });

};

// ==========================================
// Find User By ID
// ==========================================
const findUserById = (id) => {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT id, name, email, created_at
            FROM users
            WHERE id = ?
        `;

        db.get(sql, [id], (err, row) => {

            if (err) {
                return reject(err);
            }

            resolve(row);

        });

    });

};

// ==========================================
// Get All Users (Admin)
// ==========================================
const getAllUsers = () => {

    return new Promise((resolve, reject) => {

        const sql = `
            SELECT id, name, email, created_at
            FROM users
            ORDER BY created_at DESC
        `;

        db.all(sql, [], (err, rows) => {

            if (err) {
                return reject(err);
            }

            resolve(rows);

        });

    });

};

// ==========================================
// Delete User
// ==========================================
const deleteUser = (id) => {

    return new Promise((resolve, reject) => {

        const sql = `
            DELETE FROM users
            WHERE id = ?
        `;

        db.run(sql, [id], function (err) {

            if (err) {
                return reject(err);
            }

            resolve({
                deleted: this.changes
            });

        });

    });

};

// ==========================================
// Export Functions
// ==========================================
module.exports = {

    createUser,

    findUserByEmail,

    findUserById,

    getAllUsers,

    deleteUser

};