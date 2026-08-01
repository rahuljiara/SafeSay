import React, { useState } from 'react'
import messagesData from '../assets/data/messages.json'
import userData from '../assets/data/userData.json'
import ChatContainer from '../components/ChatContainer'
import Sidebar from '../components/Sidebar'
import { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/AuthContext'

const UserChat = () => {
    const { users } = useContext(ChatContext);
    const { onlineUser } = useContext(AuthContext);

    const [inputMsg, setInputMsg] = useState('');

    return (
        <div className="flex h-screen bg-[#F8F9FC]">
            <div className="hidden md:block">
                <Sidebar />
            </div>
            <div className="flex-1 overflow-hidden">
                <ChatContainer
                    messagesData={messagesData}
                    userData={users}
                    onlineUser={onlineUser}
                />
            </div>
        </div>
    )
}

export default UserChat