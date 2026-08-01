import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "./AuthContext";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [unseenMessages, setUnseenMessages] = useState({});

    const { socket, axios } = useContext(AuthContext);

    // get sidebar users
    const getUsers = async () => {
        try {

            const { data } = await axios.get("/api/messages/users");
            if (data.success) {
                setUsers(data.users);
                setUnseenMessages(data.unseenMessages);
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error(err.message);
        }
    }


    // get messages for selected users
    const getMessages = async (userId) => {
        try {

            const { data } = await axios.get(`/api/messages/${userId}`);
            if (data.success) {
                setMessages(data.messages);
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error(err.message);
        }
    }

    // send messages for selected users
    const sendMessage = async (messageData) => {
        try {
            if (!selectedUser) {
                toast.error("Please select a user first.");
                return;
            }

            console.log(messageData);
            const { data } = await axios.post(
                `/api/messages/send/${selectedUser._id}`,
                messageData
            );

            if (data.success) {
                setMessages((prev) => {
                    const exists = prev.some(
                        (msg) => msg._id === data.newMessage._id
                    );

                    if (exists) return prev;

                    return [...prev, data.newMessage];
                });
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        }
    };

    useEffect(() => {
        if (!socket) return;

        const handleNewMessage = (newMessage) => {
            const senderId =
                typeof newMessage.senderId === "object"
                    ? newMessage.senderId._id
                    : newMessage.senderId;

            if (selectedUser && senderId === selectedUser._id) {

                setMessages((prev) => {
                    const exists = prev.some(
                        (msg) => msg._id === newMessage._id
                    );

                    if (exists) return prev;

                    return [...prev, newMessage];
                });

                axios.put(`/api/messages/mark/${newMessage._id}`).catch(console.error);
            } else {
                setUnseenMessages((prev) => ({
                    ...prev,
                    [senderId]: (prev[senderId] || 0) + 1,
                }));
            }
        };

        socket.on("newMessage", handleNewMessage);

        return () => {
            socket.off("newMessage", handleNewMessage);
        };
    }, [socket, selectedUser, axios]);


    // passing all values 
    const value = {
        messages, users, selectedUser, setSelectedUser, getUsers, getMessages, sendMessage, unseenMessages, setUnseenMessages
    }

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    )
}