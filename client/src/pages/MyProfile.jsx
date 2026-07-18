import { Link } from 'react-router-dom'
import { User, ArrowLeft } from 'lucide-react'
import Box from '../components/layout/Box'
import Sidebar from '../components/Sidebar'
import Avatar from '../components/common/Avatar'
import myData from "../assets/data/myData.json"
import routes from '../route/route'

const MyProfile = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-[#F8F9FC]">
            <div className="hidden md:block">
                <Sidebar />
            </div>

            <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
                <div className="mb-4 md:hidden">
                    <Link
                        to={routes.home}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        <ArrowLeft size={18} />
                        Back to home
                    </Link>
                </div>
                <div className="mx-auto max-w-4xl space-y-6">
                    <Box>
                        <div className="flex flex-col items-center text-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EEF1FF]">
                                <Avatar
                                    src={myData.avatar}
                                    size="w-24 h-24"
                                />
                            </div>

                            <div className="mt-6 space-y-2">
                                <h1 className="text-2xl font-semibold text-gray-900">
                                    {myData.displayName}
                                </h1>

                                <p className="text-sm text-gray-500">
                                    {myData.username}
                                </p>
                            </div>

                            <Link
                                to={routes.home}
                                className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#5C6BFF] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4A5AF5]"
                            >
                                Go to Home
                            </Link>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Profile Information
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Display Name</span>
                                <span className="font-medium">{myData.displayName}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Username</span>
                                <span>{myData.username}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Permanent SafeSay ID</span>
                                <span>{myData.id}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-500">Member Since</span>
                                <span>
                                    {new Date(myData.joinedAt).toLocaleDateString("en-US", {
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </span>
                            </div>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Privacy Status
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Safe Mode</span>
                                <span className={myData.privacy.safeMode ? "text-[#22C55E]" : "text-red-500"}>
                                    {myData.privacy.safeMode ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Online Status</span>
                                <span>
                                    {myData.privacy.hideOnlineStatus ? "Hidden" : "Visible"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Read Receipts</span>
                                <span>
                                    {myData.privacy.hideReadReceipts ? "Hidden" : "Visible"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Typing Indicator</span>
                                <span>
                                    {myData.privacy.hideTypingIndicator ? "Hidden" : "Visible"}
                                </span>
                            </div>

                            <div className="mt-6">
                                <Link
                                    to={routes.managePrivacy}
                                    className="inline-flex items-center justify-center rounded-lg bg-[#5C6BFF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4A5AF5]"
                                >
                                    Manage Privacy
                                </Link>
                            </div>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Notifications
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Desktop Notifications</span>
                                <span className={myData.notifications.desktop ? "text-[#22C55E]" : "text-red-500"}>
                                    {myData.notifications.desktop ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Sound Notifications</span>
                                <span className={myData.notifications.sound ? "text-[#22C55E]" : "text-red-500"}>
                                    {myData.notifications.sound ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Message Preview</span>
                                <span>
                                    {myData.notifications.messagePreview ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Mention Alerts</span>
                                <span>
                                    {myData.notifications.mentionAlerts ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Group Notifications</span>
                                <span>
                                    {myData.notifications.groupNotifications ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Email Notifications</span>
                                <span>
                                    {myData.notifications.emailNotifications ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                        </div>

                        <div className="mt-6">
                            <Link
                                to={routes.manageNotifications}
                                className="inline-flex items-center justify-center rounded-lg bg-[#5C6BFF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4A5AF5]"
                            >
                                Manage Notifications
                            </Link>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Security
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Two-Factor Authentication</span>
                                <span className={myData.security.twoFactorAuthentication ? "text-[#22C55E]" : "text-red-500"}>
                                    {myData.security.twoFactorAuthentication ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Login Alerts</span>
                                <span>
                                    {myData.security.loginAlerts ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Session Timeout</span>
                                <span>{myData.security.sessionTimeout} Minutes</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Active Devices</span>
                                <span>{myData.security.activeDevices}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Last Password Changed</span>
                                <span>
                                    {new Date(myData.security.lastPasswordChanged).toLocaleDateString(
                                        "en-US",
                                        {
                                            month: "long",
                                            day: "numeric",
                                            year: "numeric",
                                        }
                                    )}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <Link
                                to={routes.manageSecurity}
                                className="inline-flex items-center justify-center rounded-lg bg-[#5C6BFF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4A5AF5]"
                            >
                                Manage Security
                            </Link>
                        </div>
                    </Box>

                    {/* Danger Zone */}
                    <Box>
                        <h2 className="text-lg font-semibold text-red-600">
                            Danger Zone
                        </h2>

                        <p className="mt-3 w-full text-sm leading-6 text-gray-500">
                            Permanently delete your SafeSay account along with all conversations,
                            contacts, and account data. This action cannot be undone.
                        </p>

                        <div className="mt-5">
                            <Link
                                to={routes.deleteConfirmation}
                                className="inline-flex items-center justify-center rounded-2xl bg-[#EF4444] px-6 py-3 text-sm font-medium text-white transition-all duration-200 ease-in-out hover:bg-red-600 hover:shadow-md"
                            >
                                Delete Account
                            </Link>
                        </div>
                    </Box>
                </div>
            </main>
        </div>
    )
}

export default MyProfile
