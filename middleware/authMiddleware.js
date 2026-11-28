
const authMiddleware = (req, res, next) => {
    const role = req.headers.role;

    if (!role) {
        return res.status(401).json({
            message: "Please provide your role"
        });
    }

    req.role = role;

    next();
};

const adminMiddleware = (req, res, next) => {
    if (req.role !== "admin") {
        return res.status(403).json({
            message: "Only admin can access this route"
        });
    }

    next();
};

const userMiddleware = (req, res, next) => {
    if (req.role !== "user") {
        return res.status(403).json({
            message: "Only users can access this route"
        });
    }

    next();
};

module.exports = {
    authMiddleware,
    adminMiddleware,
    userMiddleware
};
