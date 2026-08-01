import { useContext, useEffect, useRef } from "react";
import { ChatContext } from "../../../context/ChatContext";
import { AuthContext } from "../../../context/AuthContext";

const ChatNewMessages = () => {
    const { selectedUser, getMessages, messages } = useContext(ChatContext);
    const { authUser } = useContext(AuthContext);

    const scrollEnd = useRef(null);

    useEffect(() => {
        if (selectedUser) {
            getMessages(selectedUser._id);
        }
    }, [selectedUser]);

    useEffect(() => {
        scrollEnd.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const getDateLabel = (date) => {
        const today = new Date();
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);

        const messageDate = new Date(date);

        if (messageDate.toDateString() === today.toDateString()) {
            return "Today";
        }

        if (messageDate.toDateString() === yesterday.toDateString()) {
            return "Yesterday";
        }

        return messageDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <>
            {messages.map((message, index) => {
                const senderId =
                    message.senderId?._id || message.senderId?.toString();

                const currentUserId = authUser?._id?.toString();

                const isSender = senderId === currentUserId;

                // Show date section only when date changes
                const currentDate = new Date(message.createdAt).toDateString();

                const previousDate =
                    index > 0
                        ? new Date(messages[index - 1].createdAt).toDateString()
                        : null;

                const showDate = currentDate !== previousDate;

                return (
                    <div key={message._id}>
                        {showDate && (
                            <div className="my-6 flex justify-center">
                                <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-medium text-gray-500 shadow-sm">
                                    {getDateLabel(message.createdAt)}
                                </span>
                            </div>
                        )}

                        <div
                            className={`flex ${isSender ? "justify-end" : "justify-start"
                                }`}
                        >
                            <div
                                className={`max-w-[78%] overflow-hidden rounded-2xl border transition-all ${isSender
                                        ? "border-[#DCE2FF] bg-[#F8F9FF] shadow-[0_8px_24px_rgba(92,107,255,0.10)]"
                                        : "border-[#ECEFF3] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
                                    }`}
                            >
                                {message.mediaUrl && (
                                    <div>
                                        <img
                                            src={message.mediaUrl}
                                            alt="Message"
                                            className="max-h-56 max-w-[240px] rounded-2xl object-cover"
                                        />
                                    </div>
                                )}

                                <div className="px-3 py-1">
                                    {message.text && (
                                        <p className="break-words text-[14px] leading-6 text-gray-800">
                                            {message.text}
                                        </p>
                                    )}

                                    <div
                                        className={`flex justify-end text-[11px] ${isSender ? "text-[#6C78FF]" : "text-gray-400"
                                            }`}
                                    >
                                        {new Date(message.createdAt).toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: true,
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}

            <div ref={scrollEnd} />
        </>
    );
};

export default ChatNewMessages;