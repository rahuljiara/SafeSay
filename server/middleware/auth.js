import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Protecting routes
export const protectRoute = async (req, res, next) => {
    try {
        const token = req.headers.token;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return res.json({
                success: false,
                message: "User not found"
            })
        }

        req.user = user;
        next();

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}