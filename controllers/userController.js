
const User = require("../models/userModel");

// Signup
const signup = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please enter name, email and password"
        });
    }

    const newUser = User.createUser(name, email, password);

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        }
    });
};

// Get all users
const getUsers = (req, res) => {
    const users = User.getAllUsers();

    const safeUsers = users.map(({ password, ...user }) => user);

    res.json({ users: safeUsers });
};

// Delete all users
const deleteAllUsers = (req, res) => {
    User.deleteAllUsers();

    res.json({
        message: "All users deleted successfully"
    });
};

// Get single user
const getUser = (req, res) => {
    const user = User.getUserById(req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { password, ...safeUser } = user;

    res.json({ user: safeUser });
};

// Update user
const updateUser = (req, res) => {
    const updatedUser = User.updateUser(
        req.params.id,
        req.body
    );

    if (!updatedUser) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { password, ...safeUser } = updatedUser;

    res.json({
        message: "User updated successfully",
        user: safeUser
    });
};

// Get profile
const getProfile = (req, res) => {
    const user = User.getUserById(req.headers.userid);

    if (!user) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    const { password, ...safeUser } = user;

    res.json({ profile: safeUser });
};

// Update profile
const updateProfile = (req, res) => {
    const updatedUser = User.updateUser(
        req.headers.userid,
        req.body
    );

    if (!updatedUser) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    const { password, ...safeUser } = updatedUser;

    res.json({
        message: "Profile updated successfully",
        profile: safeUser
    });
};

// Delete profile
const deleteProfile = (req, res) => {
    const user = User.getUserById(req.headers.userid);

    if (!user) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    User.deleteUser(req.headers.userid);

    res.json({
        message: "Your account has been deleted"
    });
};

// Export all functions
module.exports = {
    signup,
    getUsers,
    deleteAllUsers,
    getUser,
    updateUser,
    getProfile,
    updateProfile,
    deleteProfile
};
