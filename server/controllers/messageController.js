import User from "../models/User.js"
import Message from "../models/Message.js"
import cloudinary from "../lib/cloudinary.js"
import { io, userSocketMap } from '../app.js'

// Get all users except loggedin user in sidebar
export const getUserForSidebar = async (req, res) => {
    try {
        const userId = req.user._id;

        const filterUsers = await User.find({
            _id: { $ne: userId },
        }).select("-password");

        const unseenMessages = {};

        const users = await Promise.all(
            filterUsers.map(async (user) => {
                // Unseen messages
                const unseenCount = await Message.countDocuments({
                    senderId: user._id,
                    receiverId: userId,
                    seen: false,
                });

                if (unseenCount > 0) {
                    unseenMessages[user._id] = unseenCount;
                }

                // Last message
                const lastMessage = await Message.findOne({
                    $or: [
                        { senderId: userId, receiverId: user._id },
                        { senderId: user._id, receiverId: userId },
                    ],
                })
                    .sort({ createdAt: -1 })
                    .select("text mediaUrl createdAt senderId");

                return {
                    ...user.toObject(),
                    lastMessage,
                };
            })
        );

        res.json({
            success: true,
            users,
            unseenMessages,
        });
    } catch (err) {
        res.json({
            success: false,
            message: err.message,
        });
    }
};


// Getting all messages for selected user
export const getMessages = async (req, res) => {
    try {
        const { id: selectedUserId } = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: selectedUserId },
                { senderId: selectedUserId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 });
        await Message.updateMany({
            senderId: selectedUserId, receiverId: myId
        }, { seen: true });

        res.json({
            success: true,
            messages,
        })
    }
    catch (err) {
        res.json({
            success: false,
            message: err.message,
        })
    }
}


// Mark messsage as seen
export const markMessageAsSeen = async (req, res) => {
    try {
        const { id } = req.params;
        await Message.findByIdAndUpdate(id, { seen: true });
        res.json({
            success: true,
            message: "Message marked as seen"
        })
    }
    catch (err) {
        res.json({
            success: false,
            message: err.message,
        })
    }
}


// send messages
export const sendMessage = async (req, res) => {
    try {
        const { text, mediaUrl } = req.body;

        const receiverId = req.params.id;
        const senderId = req.user._id;

        let media = "";

        if (mediaUrl) {
            const uploadResponse = await cloudinary.uploader.upload(mediaUrl);
            media = uploadResponse.secure_url;
        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            text,
            mediaUrl: media,
        });

        const receiverSocketId = userSocketMap[receiverId];

        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        res.json({
            success: true,
            newMessage,
        });
    } catch (err) {
        res.json({
            success: false,
            message: err.message,
        });
    }
};


