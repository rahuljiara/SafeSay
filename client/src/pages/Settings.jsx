import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Box from '../components/layout/Box'
import myData from "../assets/data/myData.json"
import routes from '../route/route'
import SettingItem from '../components/common/SettingItem'

const Settings = () => {
    return (
        <div className="flex h-screen bg-[#F8F9FC]">
            <div className="hidden md:block">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto bg-white p-4 sm:p-6">
                <div className="mb-4 md:hidden">
                    <Link
                        to={routes.home}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        <ArrowLeft size={18} />
                        Back to home
                    </Link>
                </div>
                {/* Header */}
                <div className="mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                        Settings
                    </h1>
                    <p className="mt-2 text-sm sm:text-base text-gray-500">
                        Manage your account, privacy, and application preferences.
                    </p>
                </div>

                <div className="space-y-6 sm:space-y-8">
                    {/* Account */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Account
                        </h2>

                        <div className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm text-gray-600">
                                    Display Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#5C6BFF]"
                                    value={myData.displayName}
                                    readOnly
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-gray-600">
                                    User ID
                                </label>

                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={myData.username}
                                        readOnly
                                        className="flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3"
                                    />

                                    <button className="rounded-2xl border border-gray-200 px-5 py-3 hover:bg-gray-50">
                                        Copy
                                    </button>
                                </div>
                                <div className="flex gap-5 pt-6">
                                    <div>
                                        <Link
                                            to={routes.logout}
                                            className="inline-flex w-36 items-center justify-center rounded-2xl bg-[#EF4444] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 ease-in-out hover:bg-[#DC2626] hover:shadow-md"
                                        >
                                            Logout
                                        </Link>
                                    </div>
                                    <div>
                                        <Link
                                            to="/logout"
                                            className="inline-flex w-60 items-center justify-center rounded-2xl bg-[#EF4444] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 ease-in-out hover:bg-[#DC2626] hover:shadow-md"
                                        >
                                            Logout From All Device
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Box>

                    {/* Privacy */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Privacy
                        </h2>

                        <div className="space-y-5">

                            {/* Safe Mode */}
                            <SettingItem
                                title="Safe Mode"
                                description="Automatically clears conversations after 24 hours to reduce long-term data exposure."
                                defaultChecked={true}
                            />

                            {/* Hide Online Status */}
                            <SettingItem
                                title="Hide Online Status"
                                description="Your online status and activity are never visible to other users."
                                defaultChecked={true}
                            />

                            {/* Hide Typing Indicator */}
                            <SettingItem
                                title="Hide Typing Indicator"
                                description="Prevent others from seeing when you're typing a message."
                                defaultChecked={true}
                            />

                            {/* Only Allow User ID Contacts */}
                            <SettingItem
                                title="Only Allow User ID Contacts"
                                description="Only people who know your SafeSay User ID can start a conversation with you."
                                defaultChecked={true}
                            />


                            {/* Lock Inactive Sessions */}
                            <SettingItem
                                title="Lock Inactive Sessions"
                                description="Automatically lock SafeSay after a period of inactivity for additional privacy."
                                defaultChecked={true}
                            />

                            {/* Auto Delete Downloaded Files */}
                            <SettingItem
                                title="Auto Delete Downloaded Files"
                                description="Automatically remove downloaded media and attachments after a configurable period."
                                defaultChecked={true}
                            />

                        </div>
                    </Box>

                    {/* Notifications */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Notifications
                        </h2>

                        <div className="space-y-5">
                            <SettingItem
                                title="Desktop Notifications"
                                description="Receive notifications on your desktop when you get new messages, even if SafeSay is in the background."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Push Notifications"
                                description="Receive push notifications on your mobile device when you get new messages."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Sound"
                                description="Play sound when receiving notification."
                                defaultChecked={true}
                            />

                        </div>
                    </Box>

                    {/* Security */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Security
                        </h2>

                        <div className="flex flex-col gap-3">

                            <Link to={routes.changePassword} className="rounded-2xl border border-gray-200 px-5 py-3 text-left hover:bg-gray-50">
                                Change Password
                            </Link>

                            <Link to={routes.deleteAllConversations} className="rounded-2xl border border-gray-200 px-5 py-3 text-left hover:bg-gray-50">
                                Delete All Conversations
                            </Link>

                        </div>
                    </Box>
                </div>
            </div>
        </div>

    )
}

export default Settings
