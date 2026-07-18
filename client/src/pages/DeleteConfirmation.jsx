import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import routes from '../route/route'

const DeleteConfirmation = () => {
    return (
        <div className="flex">
            <Sidebar />

            <div className="flex min-h-screen w-full items-center justify-center bg-[#F8F9FC] p-6">
                <div className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">

                    {/* Header */}
                    <div className="text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                            <svg
                                className="h-8 w-8 text-[#EF4444]"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 9v4m0 4h.01M5.455 19h13.09c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.723 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        </div>

                        <h1 className="mt-6 text-2xl font-semibold text-gray-900">
                            Delete Account
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            You're about to permanently delete your SafeSay account.
                            This action cannot be undone.
                        </p>
                    </div>

                    {/* Warning */}
                    <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5">
                        <p className="text-sm font-medium text-red-700">
                            The following data will be permanently removed:
                        </p>

                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-red-600">
                            <li>Your account and profile.</li>
                            <li>All conversations and messages.</li>
                            <li>Media, attachments, and shared files.</li>
                            <li>Your contacts and privacy settings.</li>
                            <li>Your unique SafeSay User ID.</li>
                        </ul>
                    </div>

                    {/* Password */}
                    <div className="mt-6 flex w-full">
                        <input
                            type="password"
                            className="border w-full border-gray-200 p-2 rounded-2xl outline-none"
                            placeholder="Enter your password"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex justify-end gap-4">
                        <Link to={routes.myProfile} className="rounded-2xl border border-gray-200 px-6 py-3 text-gray-700 transition-all duration-200 hover:bg-gray-50">
                            Cancel
                        </Link>

                        <Link
                            to={routes.accountDeleted}
                            className="rounded-2xl bg-[#EF4444] px-6 py-3 text-white transition-all duration-200 hover:bg-[#DC2626]">
                            Continue
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default DeleteConfirmation
