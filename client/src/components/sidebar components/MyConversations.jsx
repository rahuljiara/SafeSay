import { Link, useParams } from "react-router-dom";
import Avatar from "../common/Avatar";
import { useContext, useEffect } from "react";
import { ChatContext } from "../../../context/ChatContext";

const MyConversations = ({
    filteredUsers,
    unseenMessages,
    onlineUser = [],
}) => {
    const { setSelectedUser, users, setUnseenMessages } = useContext(ChatContext);

    const { username } = useParams();
    const handleSelectUser = (user) => {
        setSelectedUser(user);

        setUnseenMessages((prev) => ({
            ...prev,
            [user._id]: 0,
        }));
    };

    return (
        <div className="flex h-full flex-col p-5">

            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-500">
                My Conversations
            </p>

            <div className="flex-1 space-y-2 overflow-y-auto">

                {filteredUsers.map((user) => {
                    const isActive = user.username === username;

                    return (
                        <Link
                            key={user.username}
                            to={`/chat/${user.username}`}
                            onClick={() => handleSelectUser(user)}
                            className={`relative flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-200 ${isActive
                                ? "border border-[#5C6BFF] bg-[#EEF1FF]"
                                : "border border-transparent hover:border-gray-200 hover:bg-[#EEF1FF]"
                                }`}
                        >
                            {/* Unread Badge */}
                            {unseenMessages?.[user._id] > 0 && (
                                <div className="absolute right-3 top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#5C6BFF] px-1.5 text-[10px] font-semibold leading-none text-white shadow-sm">
                                    {unseenMessages[user._id] > 99
                                        ? "99+"
                                        : unseenMessages[user._id]}
                                </div>
                            )}

                            <div className="relative shrink-0">
                                <Avatar
                                    src={user.profilePic}
                                    size="w-10 h-10"
                                />

                                <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${onlineUser?.includes(user._id) ? 'bg-green-500' : 'bg-red-500'}`} />

                            </div>

                            <div className="min-w-0 flex-1 overflow-hidden">
                                <p className="truncate text-sm font-medium text-gray-900">
                                    {user.displayName}
                                </p>

                                <p className="truncate text-xs text-gray-500">
                                    {user.lastMessage
                                        ? user.lastMessage.mediaUrl
                                            ? "📷 Photo"
                                            : user.lastMessage.text
                                        : "No messages yet"}
                                </p>
                            </div>
                        </Link>
                    );
                })}

            </div>

        </div >
    );
};

export default MyConversations;