import Sidebar from '../components/Sidebar'
import BackToHomeBtn from '../components/common/BackToHomeBtn'

const NewConversation = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-[#F8F9FC]">
            <div className="hidden md:block">
                <Sidebar />
            </div>

            <main className="flex-1 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4 sm:p-6 md:p-8">
                    <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                        <BackToHomeBtn
                            className="mb-6 w-fit"
                            size={18}
                            text="Back to Home"
                        />

                        <h1 className="text-2xl font-semibold text-gray-900">
                            Start a Conversation
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Enter the recipient's SafeSay ID or username to begin a secure conversation.
                        </p>

                        <div className="mt-8">
                            <label
                                htmlFor="userId"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                SafeSay ID or Username
                            </label>

                            <input
                                id="userId"
                                type="text"
                                placeholder="e.g. @xyz"
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF]"
                            />
                        </div>

                        <button
                            className="mt-6 w-full rounded-2xl bg-[#5C6BFF] px-4 py-3 font-medium text-white transition hover:bg-[#4F5DF2]"
                        >
                            Continue
                        </button>

                    </div>
                </div>
            </main>
        </div>
    )
}

export default NewConversation
