import logo from "../assets/img/logo.png";
import { Link } from "react-router-dom";
import { Settings, Plus } from "lucide-react";
import MyConversations from "./sidebar components/MyConversations";
import usersData from "../assets/data/userData.json";
import myData from "../assets/data/myData.json";
import Avatar from "./common/Avatar";

export default function Sidebar() {
    return (
        <aside className="flex h-screen w-full flex-col overflow-hidden border-r border-gray-200 bg-white shadow-sm lg:w-72 lg:min-w-72">

            {/* Header */}
            <div className="border-b border-gray-200 p-5 lg:p-6">

                <Link
                    to="/"
                    className="group flex items-center gap-3 transition-opacity hover:opacity-90"
                >
                    <img
                        src={logo}
                        alt="SafeSay"
                        className="h-10 w-10 rounded-2xl object-cover shadow-sm lg:h-11 lg:w-11"
                    />

                    <div className="leading-none">
                        <h1 className="text-xl font-bold tracking-tight text-gray-900">
                            SafeSay
                        </h1>

                        <p className="mt-1 text-xs text-gray-500">
                            Secure Messaging
                        </p>
                    </div>
                </Link>

                <Link
                    to="/new-chat"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5C6BFF] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#4F5DF2]"
                >
                    <Plus size={18} />
                    <span>New Chat</span>
                </Link>

            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
                <MyConversations usersData={usersData} />
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 p-3">

                <Link
                    to="/my-profile"
                    className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 transition hover:bg-gray-50 hover:shadow-sm"
                >
                    <Avatar
                        src={myData.avatar}
                        size="w-10 h-10"
                    />

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-900">
                            {myData.displayName}
                        </p>

                        <p className="truncate text-xs text-gray-500">
                            {myData.username}
                        </p>
                    </div>
                </Link>

                <Link
                    to="/settings"
                    className="mt-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100"
                >
                    <Settings size={18} />
                    <span>Settings</span>
                </Link>

            </div>

        </aside>
    );
}