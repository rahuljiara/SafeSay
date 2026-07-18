import { Link } from 'react-router-dom'

const AccountDeleted = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F8F9FC] p-6">
            <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                    <svg
                        className="h-8 w-8 text-[#22C55E]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>

                <h1 className="mt-6 text-2xl font-semibold text-gray-900">
                    Account Deleted
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Your SafeSay account has been permanently deleted.
                    All associated conversations, files, and account data have been securely removed.
                </p>

                <div className="mt-6 rounded-2xl border border-gray-200 bg-[#F8F9FC] p-4">
                    <p className="text-sm text-gray-600">
                        Thank you for using <span className="font-medium text-gray-900">SafeSay</span>.
                    </p>
                </div>

                <div className="mt-6 flex justify-center">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center rounded-2xl bg-[#5C6BFF] px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 ease-in-out hover:bg-[#4F5DF2] hover:shadow-md"
                    >
                        Return to Home
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default AccountDeleted
