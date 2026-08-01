import { Link, useParams } from 'react-router-dom'
import Box from '../components/layout/Box'
import Sidebar from '../components/Sidebar'
import Avatar from '../components/common/Avatar'
import formatLastSeen from '../utils/formatLastSeen'
import BackToHomeBtn from '../components/common/BackToHomeBtn'
import { ChatContext } from "../../context/ChatContext";
import { useContext } from "react";
import { AuthContext } from '../../context/AuthContext'

const UserProfile = () => {
    const username = useParams();
    const { users } = useContext(ChatContext);
    const { onlineUser } = useContext(AuthContext);

    const user = users.find(user => user.username === username.username);

    return (
        <div className="flex h-screen overflow-hidden bg-[#F8F9FC]">
            <div className="hidden md:block">
                <Sidebar />
            </div>

            <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
                <div className="mb-4 md:hidden">
                    <BackToHomeBtn
                        className="w-fit"
                        size={18}
                        text="Back to home"
                    />
                </div>
                <div className="mx-auto max-w-4xl space-y-6">

                    {/* Hero */}
                    <Box>
                        <div className="flex flex-col items-center text-center">
                            <div className="flex h-30 w-30 items-center justify-center rounded-full bg-[#EEF1FF]">
                                <Avatar src={user.profilePic}
                                    size="w-30 h-30" />
                            </div>

                            <div className="mt-6 space-y-2">
                                <h1 className="text-2xl font-semibold text-gray-900">
                                    {user.displayName}
                                </h1>

                                <p className="text-sm text-gray-500">
                                    {user.username}
                                </p>
                            </div>

                            <span
                                className={`mt-5 rounded-full px-4 py-2 text-xs font-medium ${onlineUser?.includes(user._id)
                                    ? "bg-green-100 text-green-700"
                                    : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {onlineUser?.includes(user._id)
                                    ? "Online"
                                    : `Last seen...`}
                            </span>

                            <Link
                                to={`/chat/${user.username}`}
                                className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#5C6BFF] px-6 py-3 text-sm font-medium text-white hover:bg-[#4A5AF5]"
                            >
                                Go to chat
                            </Link>
                        </div>
                    </Box>

                    {/* Contact Information */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Contact Information
                        </h2>

                        <div className="space-y-5">

                            <div className="flex justify-between">
                                <span className="text-gray-500">Display Name</span>
                                <span>{user.displayName}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Username</span>
                                <span>{user.username}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Member Since</span>
                                <span>
                                    {new Date(user.joinedAt).toLocaleDateString("en-US", {
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </span>
                            </div>

                        </div>
                    </Box>

                    {/* Conversation */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Conversation
                        </h2>

                        <div className="space-y-5">

                            <div className="flex justify-between">
                                <span>Messages</span>
                                <span>248</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Shared Media</span>
                                <span>34</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Shared Files</span>
                                <span>8</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Conversation Started</span>
                                <span>July 2024</span>
                            </div>

                        </div>
                    </Box>



                </div>
            </main>
        </div>
    )
}

export default UserProfile