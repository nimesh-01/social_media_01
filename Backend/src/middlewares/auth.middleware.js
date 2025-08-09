const jwt = require('jsonwebtoken');
const userModel = require('../model/user.model');

async function authMiddleware(req, res, next) {
    try {
        const { token } = req.cookies;

        if (!token) {
            return res.status(401).json({ message: "Unauthorized access" });
        }

        // ✅ Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: "User not found, please log in again" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(401).json({
            message: "Invalid or expired token, please login again"
        });
    }
}

module.exports = authMiddleware;
