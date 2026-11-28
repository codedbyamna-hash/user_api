
const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

const {
    authMiddleware,
    adminMiddleware,
    userMiddleware
} = require("../middleware/authMiddleware");

// Signup
router.post("/", userController.signup);

// User profile routes
router.get(
    "/profile",
    authMiddleware,
    userMiddleware,
    userController.getProfile
);

router.patch(
    "/profile",
    authMiddleware,
    userMiddleware,
    userController.updateProfile
);

router.delete(
    "/profile",
    authMiddleware,
    userMiddleware,
    userController.deleteProfile
);

// All users
router.get(
    "/",
    authMiddleware,
    userController.getUsers
);

// Delete all users (Admin)
router.delete(
    "/",
    authMiddleware,
    adminMiddleware,
    userController.deleteAllUsers
);

// Single user
router.get(
    "/:id",
    authMiddleware,
    userController.getUser
);

// Update user (Admin)
router.patch(
    "/:id",
    authMiddleware,
    adminMiddleware,
    userController.updateUser
);

module.exports = router;
