import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Box from '../components/layout/Box'
import myData from "../assets/data/myData.json"
import routes from '../route/route'
import SettingItem from '../components/common/SettingItem'
import { AuthContext } from '../../context/AuthContext'
import { useContext } from 'react'

const Settings = () => {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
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

                            <SettingItem
                                title="Display My Profile Photo"
                                description="Choose whether other users can view your profile picture."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Display My Bio"
                                description="Allow other users to see your bio on your profile."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Allow Username Search"
                                description="Allow people to find your account using your username."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Allow SafeSay ID Search"
                                description="Allow users to search and connect using your permanent SafeSay ID."
                                defaultChecked={true}
                            />

                        </div>
                    </Box>

                    {/* Privacy */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Privacy
                        </h2>

                        <div className="space-y-5">

                            <SettingItem
                                title="Safe Mode"
                                description="Automatically remove sensitive traces and apply additional privacy protections."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Hide Online Status"
                                description="Hide your online and last active status from everyone."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Hide Typing Indicator"
                                description="Prevent others from seeing when you're typing."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Hide Read Receipts"
                                description="Don't notify others when you've read their messages."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Only Allow SafeSay ID Contacts"
                                description="Only users who know your permanent SafeSay ID can message you."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Auto Delete Chats"
                                description="Automatically delete inactive conversations after 15 days."
                                defaultChecked={true}
                            />

                        </div>
                    </Box>

                    {/* Security */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Security
                        </h2>

                        <div className="space-y-5">

                            <SettingItem
                                title="Login Alerts"
                                description="Receive alerts whenever your account is accessed from a new device."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Lock App with PIN"
                                description="Require a PIN before opening SafeSay."
                                defaultChecked={false}
                            />

                            <SettingItem
                                title="Auto Lock"
                                description="Automatically lock the app after a period of inactivity."
                                defaultChecked={false}
                            />

                            <SettingItem
                                title="Require PIN Before Sending Messages"
                                description="Ask for your PIN before sending sensitive messages."
                                defaultChecked={false}
                            />

                        </div>
                    </Box>

                    {/* Chat */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Chat
                        </h2>

                        <div className="space-y-5">

                            <SettingItem
                                title="Enter to Send"
                                description="Press Enter to send messages."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Media Auto Download"
                                description="Automatically download received images and files."
                                defaultChecked={false}
                            />

                            <SettingItem
                                title="Compress Images Before Upload"
                                description="Reduce image size before sending to save bandwidth."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Link Preview"
                                description="Display previews for supported links."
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
                                description="Receive notifications while using SafeSay on desktop."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Push Notifications"
                                description="Receive notifications even when the app is closed."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Sound"
                                description="Play a notification sound for new messages."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Message Preview"
                                description="Show message content inside notifications."
                                defaultChecked={false}
                            />

                        </div>
                    </Box>

                    {/* Appearance */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Appearance
                        </h2>

                        <div className="space-y-5">

                            <SettingItem
                                title="Dark Mode"
                                description="Use the dark theme throughout the application."
                                defaultChecked={false}
                            />

                            <SettingItem
                                title="Compact Layout"
                                description="Reduce spacing to display more content on screen."
                                defaultChecked={false}
                            />

                            <SettingItem
                                title="Animations"
                                description="Enable smooth transitions and interface animations."
                                defaultChecked={true}
                            />

                        </div>
                    </Box>

                    {/* Storage & Data */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Storage & Data
                        </h2>

                        <div className="space-y-5">

                            <SettingItem
                                title="Save Media"
                                description="Store received images and files locally."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Auto Delete Cached Media"
                                description="Automatically remove cached media after 30 days."
                                defaultChecked={true}
                            />

                            <SettingItem
                                title="Reduce Data Usage"
                                description="Compress uploads to reduce mobile and internet data usage."
                                defaultChecked={false}
                            />

                        </div>
                    </Box>

                    {/* Danger Zone */}
                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-red-600">
                            Danger Zone
                        </h2>

                        <div className="space-y-3">

                            {/* Delete All Chats */}
                            <button
                                onClick={() => navigate(routes.deleteAllChats)}
                                className="flex w-full items-center justify-between rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-left transition hover:border-red-200 hover:bg-red-100"
                            >
                                <div>
                                    <h3 className="font-medium text-red-700">
                                        Delete All Chats
                                    </h3>

                                    <p className="mt-1 text-sm text-red-500">
                                        Permanently remove every conversation from your account.
                                    </p>
                                </div>

                                <ChevronRight size={20} className="text-red-400" />
                            </button>

                            {/* Delete Account */}
                            <button
                                onClick={() => navigate(routes.deleteConfirmation)}
                                className="flex w-full items-center justify-between rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-left transition hover:border-red-200 hover:bg-red-100"
                            >
                                <div>
                                    <h3 className="font-medium text-red-700">
                                        Delete Account
                                    </h3>

                                    <p className="mt-1 text-sm text-red-500">
                                        Permanently delete your SafeSay account and all associated data.
                                    </p>
                                </div>

                                <ChevronRight size={20} className="text-red-400" />
                            </button>

                            {/* Logout All Devices */}
                            <button
                                onClick={() => navigate(routes.logout)}
                                className="flex w-full items-center justify-between rounded-xl border border-orange-100 bg-orange-50 px-5 py-4 text-left transition hover:border-orange-200 hover:bg-orange-100"
                            >
                                <div>
                                    <h3 className="font-medium text-orange-700">
                                        Logout from All Devices
                                    </h3>

                                    <p className="mt-1 text-sm text-orange-500">
                                        Sign out of SafeSay on every device currently connected.
                                    </p>
                                </div>

                                <ChevronRight size={20} className="text-orange-400" />
                            </button>

                        </div>
                    </Box>

                </div>
            </div>
        </div>

    )
}

export default Settings
