import ChatNewMessages from "./ChatNewMessages";

const ChatMessages = ({ messagesData }) => {
    return (
        <div className="flex-1 overflow-y-auto bg-[#F8F9FC] px-4 py-4 md:px-6 md:py-6">
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">

                {/* Chat Messages */}
                <ChatNewMessages messagesData={messagesData} />

            </div>
        </div>
    );
};

export default ChatMessages;