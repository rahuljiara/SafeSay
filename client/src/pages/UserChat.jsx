import React from 'react'
import messagesData from '../assets/data/messages.json'
import userData from '../assets/data/userData.json'
import ChatContainer from '../components/ChatContainer'
import Sidebar from '../components/Sidebar'

const UserChat = () => {
    return (
        <div className="flex h-screen bg-[#F8F9FC]">
            {/* Sidebar: hidden on mobile, visible on md+ */}
            <div className="hidden md:block">
                <Sidebar />
            </div>

            {/* Chat */}
            <div className="flex-1 overflow-hidden">
                <ChatContainer
                    messagesData={messagesData}
                    userData={userData}
                />
            </div>
        </div>
    )
}

export default UserChat