import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            require: true
        },
        receiverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            require: true
        },
        text: {
            type: String,
        },
        mediaUrl: {
            type: String,
            default: "",
        },
        seen: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);


const Message = mongoose.model("Message", userSchema);
export default Message;