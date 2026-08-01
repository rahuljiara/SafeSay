import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import bcrypt from "bcryptjs";

// Create an account
export const signup = async (req, res) => {

    const { username, displayName, password } = req.body;
    try {
        if (!username || !displayName || !password) {
            return res.json({ success: false, message: "Missing Details" })
        }
        const user = await User.findOne({ username })
        if (user) {
            return res.json({ success: false, message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            username: username.toLowerCase(),
            displayName,
            password: hashedPassword
        });

        const token = generateToken(newUser._id);

        res.json({
            success: true,
            user: newUser,
            message: "User Created Successfully",
            token,
        })
    }
    catch (err) {
        return res.status(500).json(
            {
                success: false,
                message: err.message
            }
        );
    }
}


// login User
export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        // checking if user exists or not
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        // check password
        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            })
        }

        // generate token
        const token = generateToken(user._id);
        res.json({
            success: true,
            user,
            token,
            message: "Logged in successfully"
        })

    } catch (err) {
        res.json({
            success: false,
            message: err.message
        })
    }
}


// Checking user is authenticated or not
export const checkAuth = (req, res) => {
    res.json({
        success: true,
        user: req.user
    })
}


// Update Profile
export const updateProfile = async (req, res) => {
    try {
        const { profilePic, bio, displayName } = req.body;

        const userId = req.user._id;
        let updatedUser;

        if (!profilePic) {
            updatedUser = await User.findByIdAndUpdate(userId, { bio, displayName }, { new: true });
        }
        else {
            const upload = await cloudinary.uploader.upload(profilePic, {
                folder: "SafeSay/profile-images",
                public_id: `user_${userId}`,
                overwrite: true,
            });
            updatedUser = await User.findByIdAndUpdate(userId, { profilePic: upload.secure_url, bio, displayName }, { new: true });
        }

        res.json({
            success: true,
            user: updatedUser,
            message: "Profile Updated Successfully"
        })

    } catch (err) {
        res.json({
            success: false,
            message: err.message
        })
    }
}