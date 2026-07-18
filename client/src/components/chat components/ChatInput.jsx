import { SendHorizontal } from "lucide-react";

const ChatInput = () => {
    return (
        <div className="shrink-0 border-t border-gray-200 bg-white p-4 md:p-6">

            <form className="flex items-center gap-3">

                <input
                    type="text"
                    placeholder="Type a secure message..."
                    className="flex-1 rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#5C6BFF] focus:ring-4 focus:ring-[#EEF1FF] md:px-5"
                />

                <button
                    type="submit"
                    className="flex shrink-0 items-center gap-2 rounded-2xl bg-[#5C6BFF] px-4 py-3 font-medium text-white transition hover:bg-[#4F5DF2] md:px-6"
                >
                    <SendHorizontal size={18} />

                    <span className="hidden sm:inline">
                        Send
                    </span>
                </button>

            </form>

        </div>
    );
};

export default ChatInput;