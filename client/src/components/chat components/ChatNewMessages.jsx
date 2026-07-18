const ChatNewMessages = ({ messagesData }) => {
    return (
        <>
            {messagesData.map((message, index) => (
                <div
                    key={index}
                    className={`flex ${message.isSender ? "justify-end" : "justify-start"
                        }`}
                >
                    <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2 shadow-sm sm:max-w-[75%] ${message.isSender
                                ? "bg-[#EEF1FF]"
                                : "border border-gray-200 bg-white"
                            }`}
                    >
                        <p className="break-words text-sm text-gray-900">
                            {message.message}
                        </p>

                        <p className="mt-1 text-right text-[11px] text-gray-400">
                            {message.time}
                        </p>
                    </div>
                </div>
            ))}
        </>
    );
};

export default ChatNewMessages;