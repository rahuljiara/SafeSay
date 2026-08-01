import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        displayName: {
            type: String,
            required: true,
            trim: true,
        },

        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 6,
        },

        profilePic: {
            type: String,
            default: "",
        },

        bio: {
            type: String,
            default: "",
            maxlength: 300,
            trim: true,
        },

        settings: {

            account: {
                showProfilePhoto: {
                    type: Boolean,
                    default: true,
                },

                showBio: {
                    type: Boolean,
                    default: true,
                },

                allowUsernameSearch: {
                    type: Boolean,
                    default: true,
                },

                allowUserIdSearch: {
                    type: Boolean,
                    default: true,
                },
            },

            privacy: {
                safeMode: {
                    type: Boolean,
                    default: true,
                },

                hideOnlineStatus: {
                    type: Boolean,
                    default: true,
                },

                hideTypingIndicator: {
                    type: Boolean,
                    default: true,
                },

                hideReadReceipts: {
                    type: Boolean,
                    default: false,
                },

                onlyAllowUserIdContacts: {
                    type: Boolean,
                    default: true,
                },

                blockUnknownUsers: {
                    type: Boolean,
                    default: false,
                },

                autoDeleteChats: {
                    enabled: {
                        type: Boolean,
                        default: true,
                    },

                    days: {
                        type: Number,
                        default: 15,
                    },
                },
            },

            security: {
                loginAlerts: {
                    type: Boolean,
                    default: true,
                },

                appLock: {
                    type: Boolean,
                    default: false,
                },

                autoLock: {
                    type: Boolean,
                    default: false,
                },

                requirePinBeforeSending: {
                    type: Boolean,
                    default: false,
                },
            },

            chat: {
                enterToSend: {
                    type: Boolean,
                    default: true,
                },

                mediaAutoDownload: {
                    type: Boolean,
                    default: false,
                },

                compressImages: {
                    type: Boolean,
                    default: true,
                },

                linkPreview: {
                    type: Boolean,
                    default: true,
                },
            },

            notifications: {
                desktop: {
                    type: Boolean,
                    default: true,
                },

                push: {
                    type: Boolean,
                    default: true,
                },

                sound: {
                    type: Boolean,
                    default: true,
                },

                messagePreview: {
                    type: Boolean,
                    default: false,
                },
            },

            appearance: {
                theme: {
                    type: String,
                    enum: ["light", "dark", "system"],
                    default: "system",
                },

                compactMode: {
                    type: Boolean,
                    default: false,
                },

                animations: {
                    type: Boolean,
                    default: true,
                },
            },

            storage: {
                saveMedia: {
                    type: Boolean,
                    default: true,
                },

                autoDeleteCache: {
                    type: Boolean,
                    default: true,
                },

                reduceDataUsage: {
                    type: Boolean,
                    default: false,
                },
            },
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;