import { Link, useParams } from "react-router-dom";
import Avatar from "../common/Avatar";

const MyConversations = ({ usersData }) => {
    const { username } = useParams();

    return (
        <div className="flex h-full flex-col p-5">

            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-500">
                My Conversations
            </p>

            <div className="flex-1 space-y-2 overflow-y-auto">

                {usersData.map((user) => {
                    const isActive = user.username === username;

                    return (
                        <Link
                            key={user.username}
                            to={`/chat/${user.username}`}
                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-200 ${isActive
                                ? "bg-[#EEF1FF] border border-[#5C6BFF]"
                                : "border border-transparent hover:border-gray-200 hover:bg-[#EEF1FF]"
                                }`}
                        >
                            <div className="relative shrink-0">
                                <Avatar
                                    src={user.avatar}
                                    size="w-10 h-10"
                                />

                                {user.chat.status === "online" && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                                )}
                            </div>

                            <div className="min-w-0 flex-1 overflow-hidden">
                                <p className="truncate text-sm font-medium text-gray-900">
                                    {user.displayName}
                                </p>

                                <p className="truncate text-xs text-gray-500">
                                    {user.chat.lastMessage}
                                </p>
                            </div>
                        </Link>
                    );
                })}

            </div>

        </div>
    );
};

export default MyConversations;