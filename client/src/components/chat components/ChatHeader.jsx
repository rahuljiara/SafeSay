import { Link } from "react-router-dom";
import Avatar from "../common/Avatar";
import BackToHomeBtn from "../common/BackToHomeBtn";

const ChatHeader = ({ selectedUser }) => {
    return (
        <header className="flex items-center justify-between border-b border-gray-200 bg-white p-4 md:p-6">

            {/* User */}
            <Link
                to={`/${selectedUser.username}/profile`}
                className="flex min-w-0 items-center gap-3"
            >
                <div className="relative shrink-0">
                    <Avatar
                        src={selectedUser.avatar}
                        size="w-12 h-12"
                    />

                    <span
                        className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${selectedUser.chat.status === "online"
                                ? "bg-green-500"
                                : "bg-gray-400"
                            }`}
                    />
                </div>

                <div className="min-w-0">
                    <h2 className="truncate text-base font-semibold text-gray-900 md:text-lg">
                        {selectedUser.displayName}
                    </h2>

                    <p className="truncate text-sm text-gray-500">
                        {selectedUser.chat.status === "online"
                            ? "Online"
                            : "Offline"}{" "}
                        • {selectedUser.username}
                    </p>
                </div>
            </Link>

            {/* Actions */}
            <div className="ml-4 flex items-center gap-2">

                <div className="hidden sm:block">
                    <BackToHomeBtn
                        size={18}
                        className="w-fit"
                    />
                </div>

                <Link
                    to={`/${selectedUser.username}/profile`}
                    className="rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
                >
                    <span className="hidden sm:inline">
                        View Profile
                    </span>

                    <span className="sm:hidden">
                        Profile
                    </span>
                </Link>

            </div>

        </header>
    );
};

export default ChatHeader;