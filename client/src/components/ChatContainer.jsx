import ChatHeader from './chat components/ChatHeader'
import ChatMessages from './chat components/ChatMessages'
import ChatInput from './chat components/ChatInput'
import { useParams } from 'react-router-dom'


const ChatContainer = ({ userData, messagesData }) => {
    const username = useParams();
    const selectedUser = userData.find((user) => user.username === username.username);
    return (
        <div className="flex min flex-1 flex-col border h-screen w-full border-gray-200 bg-white bg-green-600 shadow-sm overflow-hidden">

            {/* Header */}
            <ChatHeader selectedUser={selectedUser} />

            {/* Messages */}
            <ChatMessages messagesData={messagesData} />

            {/* Input */}
            <ChatInput />

        </div>
    )
}

export default ChatContainer
