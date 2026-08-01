import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera } from 'lucide-react'
import { useState, useRef } from "react";
import Box from '../components/layout/Box'
import Sidebar from '../components/Sidebar'
import Avatar from '../components/common/Avatar'
import myData from "../assets/data/myData.json"
import routes from '../route/route'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const MyProfile = () => {
    const { authUser, updateProfile, logout } = useContext(AuthContext);

    const [isEditing, setIsEditing] = useState(false);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const [previewImage, setPreviewImage] = useState(authUser.profilePic);

    const [formData, setFormData] = useState({
        profileImage: authUser.profilePic, // String initially
        displayName: authUser.displayName,
        username: authUser.username,
        bio: authUser.bio,
    });

    const handleImageClick = () => {
        if (isEditing) {
            fileInputRef.current.click();
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        // Preview image
        setPreviewImage(URL.createObjectURL(file));

        // Store actual File
        setFormData((prev) => ({
            ...prev,
            profileImage: file,
        }));
    };

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setFormData({
            profileImage: authUser.profilePic,
            displayName: authUser.displayName,
            username: authUser.username,
            bio: authUser.bio,
        });

        setPreviewImage(authUser.profilePic);
        setIsEditing(false);
    };
    const handleSave = async () => {
        try {
            const data = {
                displayName: formData.displayName,
                username: formData.username,
                bio: formData.bio,
            };

            // No new image selected
            if (!(formData.profileImage instanceof File)) {
                await updateProfile(data);
                setIsEditing(false);
                navigate(routes.myProfile, { replace: true });
                return;
            }

            const reader = new FileReader();

            reader.onload = async () => {
                await updateProfile({
                    ...data,
                    profilePic: reader.result,
                });

                setIsEditing(false);
                navigate(routes.myProfile, { replace: true });
            };

            reader.onerror = (err) => {
                console.log(err);
            };

            reader.readAsDataURL(formData.profileImage);
        } catch (error) {
            console.log(error);
        }
    };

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
                <div className="mx-auto max-w-full space-y-6">
                    <div className="grid h-full min-h-[calc(100vh-120px)] grid-cols-1 gap-6 xl:grid-cols-[360px_1fr]">

                        {/* ================= Left Card ================= */}
                        <Box className="h-full">
                            <div className="relative flex h-full flex-col items-center">

                                {/* Edit */}
                                <button
                                    onClick={handleEdit}
                                    className="absolute right-0 top-0 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                                >
                                    ✏️ Edit
                                </button>

                                {/* Avatar */}
                                <div className="mt-4 relative">

                                    <div
                                        onClick={handleImageClick}
                                        className={`flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-[#EEF1FF]
                    ${isEditing ? "cursor-pointer" : ""}`}
                                    >
                                        <Avatar
                                            src={previewImage}
                                            size="w-28 h-28"
                                        />
                                    </div>

                                    {isEditing && (
                                        <button
                                            type="button"
                                            onClick={handleImageClick}
                                            className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#5C6BFF] text-white shadow-lg hover:bg-[#4A5AF5]"
                                        >
                                            <Camera size={18} />
                                        </button>
                                    )}

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </div>

                                {/* User */}
                                <div className="mt-6 text-center">

                                    <h1 className="text-2xl font-bold text-gray-900">
                                        {formData.displayName}
                                    </h1>

                                    <p className="mt-1 text-gray-500">
                                        @{formData.username}
                                    </p>

                                </div>

                                {/* Bio */}
                                <div className="mt-8 flex-1 w-full">

                                    <label className="mb-2 block text-sm font-semibold text-gray-600">
                                        Bio
                                    </label>

                                    <textarea
                                        rows={6}
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        disabled={true}
                                        className={`w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition`}
                                    />
                                </div>

                                {/* Bottom Buttons */}
                                {isEditing ? (
                                    <div className="mt-10 flex justify-end gap-4 border-t border-gray-200 pt-6">

                                        <button
                                            onClick={handleCancel}
                                            className="rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            onClick={handleSave}
                                            className="rounded-xl bg-[#5C6BFF] px-6 py-3 font-medium text-white transition hover:bg-[#4A5AF5]"
                                        >
                                            Save Changes
                                        </button>

                                    </div>
                                ) : (
                                    <div className="mt-8 flex w-full gap-4">

                                        <Link
                                            to={routes.home}
                                            className="flex-1 rounded-xl bg-[#5C6BFF] py-3 text-center text-sm font-medium text-white transition hover:bg-[#4A5AF5]"
                                        >
                                            Home
                                        </Link>

                                        <button
                                            onClick={logout}
                                            className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-medium text-white transition hover:bg-red-600"
                                        >
                                            Logout
                                        </button>

                                    </div>
                                )}

                            </div>
                        </Box>

                        {/* ================= Right Card ================= */}

                        <Box className="h-full">

                            <div className="flex h-full flex-col">

                                <h2 className="mb-8 text-2xl font-bold text-gray-900">
                                    Profile Information
                                </h2>

                                <div className="flex-1 space-y-6">
                                    {/* Display Name & Username */}
                                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-600">
                                                Display Name
                                            </label>

                                            <input
                                                type="text"
                                                name="displayName"
                                                value={formData.displayName}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className={`w-full rounded-xl border px-4 py-3 outline-none transition ${isEditing
                                                    ? "border-[#5C6BFF] bg-white focus:ring-4 focus:ring-[#EEF1FF]"
                                                    : "cursor-not-allowed border-gray-200 bg-gray-50"
                                                    }`}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-600">
                                                Username
                                            </label>

                                            <input
                                                type="text"
                                                name="username"
                                                value={formData.username}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className={`w-full rounded-xl border px-4 py-3 outline-none transition ${isEditing
                                                    ? "border-[#5C6BFF] bg-white focus:ring-4 focus:ring-[#EEF1FF]"
                                                    : "cursor-not-allowed border-gray-200 bg-gray-50"
                                                    }`}
                                            />
                                        </div>

                                    </div>

                                    {/* Permanent ID & Member Since */}
                                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-600">
                                                Permanent SafeSay ID
                                            </label>

                                            <input
                                                type="text"
                                                value={authUser._id}
                                                disabled
                                                className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-600"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-600">
                                                Member Since
                                            </label>

                                            <input
                                                type="text"
                                                disabled
                                                value={new Date(formData.createdAt).toLocaleDateString(
                                                    "en-US",
                                                    {
                                                        month: "long",
                                                        day: "numeric",
                                                        year: "numeric",
                                                    }
                                                )}
                                                className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-600"
                                            />
                                        </div>

                                    </div>

                                    {/* Bio */}
                                    <div className="space-y-2">

                                        <label className="text-sm font-medium text-gray-600">
                                            About You
                                        </label>

                                        <textarea
                                            rows={8}
                                            name="bio"
                                            value={formData.bio}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className={`w-full resize-none rounded-xl border px-4 py-3 outline-none transition ${isEditing
                                                ? "border-[#5C6BFF] bg-white focus:ring-4 focus:ring-[#EEF1FF]"
                                                : "cursor-not-allowed border-gray-200 bg-gray-50"
                                                }`}
                                        />

                                    </div>

                                    {/* Read Only Information */}
                                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-600">
                                                Account Status
                                            </label>

                                            <input
                                                type="text"
                                                value="Active"
                                                disabled
                                                className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-600">
                                                Profile Visibility
                                            </label>

                                            <input
                                                type="text"
                                                value={
                                                    authUser.settings.account.showProfilePhoto
                                                        ? "Public"
                                                        : "Private"
                                                }
                                                disabled
                                                className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3"
                                            />
                                        </div>

                                    </div>

                                </div>
                            </div>

                        </Box>

                    </div>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Privacy Status
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Safe Mode</span>
                                <span
                                    className={
                                        myData?.settings?.privacy?.safeMode
                                            ? "text-[#22C55E]"
                                            : "text-red-500"
                                    }
                                >
                                    {myData?.settings?.privacy?.safeMode
                                        ? "Enabled"
                                        : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Online Status</span>
                                <span>
                                    {myData?.settings?.privacy?.hideOnlineStatus
                                        ? "Hidden"
                                        : "Visible"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Read Receipts</span>
                                <span>
                                    {myData?.settings?.privacy?.hideReadReceipts
                                        ? "Hidden"
                                        : "Visible"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Typing Indicator</span>
                                <span>
                                    {myData?.settings?.privacy?.hideTypingIndicator
                                        ? "Hidden"
                                        : "Visible"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>User ID Contacts</span>
                                <span>
                                    {myData?.settings?.privacy?.onlyAllowUserIdContacts
                                        ? "Only User ID"
                                        : "Everyone"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Unknown Users</span>
                                <span>
                                    {myData?.settings?.privacy?.blockUnknownUsers
                                        ? "Blocked"
                                        : "Allowed"}
                                </span>
                            </div>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Security
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Login Alerts</span>
                                <span>
                                    {myData?.settings?.security?.loginAlerts ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>App Lock</span>
                                <span>
                                    {myData?.settings?.security?.appLock ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Auto Lock</span>
                                <span>
                                    {myData?.settings?.security?.autoLock ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>PIN Before Sending</span>
                                <span>
                                    {myData?.settings?.security?.requirePinBeforeSending ? "Enabled" : "Disabled"}
                                </span>
                            </div>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Chat
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Enter to Send</span>
                                <span>
                                    {myData?.settings?.chat?.enterToSend ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Media Auto Download</span>
                                <span>
                                    {myData?.settings?.chat?.mediaAutoDownload ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Compress Images</span>
                                <span>
                                    {myData?.settings?.chat?.compressImages ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Link Preview</span>
                                <span>
                                    {myData?.settings?.chat?.linkPreview ? "Enabled" : "Disabled"}
                                </span>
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
                                <span>
                                    {myData?.settings?.notifications?.desktop ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Push Notifications</span>
                                <span>
                                    {myData?.settings?.notifications?.push ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Sound</span>
                                <span>
                                    {myData?.settings?.notifications?.sound ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Message Preview</span>
                                <span>
                                    {myData?.settings?.notifications?.messagePreview ? "Enabled" : "Disabled"}
                                </span>
                            </div>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Appearance
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Theme</span>
                                <span className="capitalize">
                                    {myData?.settings?.appearance?.theme}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Compact Mode</span>
                                <span>
                                    {myData?.settings?.appearance?.compactMode ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Animations</span>
                                <span>
                                    {myData?.settings?.appearance?.animations ? "Enabled" : "Disabled"}
                                </span>
                            </div>
                        </div>
                    </Box>

                    <Box>
                        <h2 className="mb-6 text-lg font-semibold text-gray-900">
                            Storage
                        </h2>

                        <div className="space-y-5">
                            <div className="flex justify-between">
                                <span>Save Media</span>
                                <span>
                                    {myData?.settings?.storage?.saveMedia ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Auto Delete Cache</span>
                                <span>
                                    {myData?.settings?.storage?.autoDeleteCache ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Reduce Data Usage</span>
                                <span>
                                    {myData?.settings?.storage?.reduceDataUsage ? "Enabled" : "Disabled"}
                                </span>
                            </div>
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
