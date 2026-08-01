import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import toast from "react-hot-toast";
import { io } from 'socket.io-client';

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;
export const AuthContext = createContext();



export const AuthProvider = ({ children }) => {

    // geting token form local storage
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUser, setOnlineUser] = useState([]);
    const [socket, setSocket] = useState(null);

    // check if user is authenticated or not
    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");

            if (data.success) {
                setAuthUser(data.user);
                connectSocket(data.user);
            }
        } catch (err) {
            console.log(err.response);
            toast.error(err.response?.data?.message || err.message);
        }
    };

    // Login and signup both function to handle user authentication
    const login = async (state, credentials) => {
        try {
            const { data } = await axios.post(`/api/auth/${state}`, credentials);

            if (!data.success) {
                toast.error(data.message);
                return;
            }

            // Save token first
            axios.defaults.headers.common["token"] = data.token;
            localStorage.setItem("token", data.token);
            setToken(data.token);

            // Update authenticated user
            setAuthUser(data.user);

            // Connect socket
            connectSocket(data.user);

            toast.success(data.message);

        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        }
    };

    // Logout function to handle user logout
    const logout = () => {
        localStorage.removeItem("token");
        setAuthUser(null);
        setToken("");
        setOnlineUser([]);
        axios.defaults.headers.common["token"] = "";
        toast.success("Logout successfully");
        socket.disconnect();
    }

    // update profile
    const updateProfile = async (body) => {
        try {
            const { data } = await axios.put(`/api/auth/update-profile`, body);
            if (data.success) {
                setAuthUser(data.user);
                toast.success("Profile Updated Successfully!");
            }
            else {
                toast.error(data.message)
            }
        } catch (err) {
            toast.error(err.message)
        }
    }

    // connect socket function to handle socket connection 
    const connectSocket = (userData) => {
        if (!userData || socket?.connected) return;

        const newSocket = io(backendUrl, {
            query: {
                userId: userData._id,
            }
        })
        newSocket.connect();
        setSocket(newSocket);

        newSocket.on("getOnlineUsers", (userIds) => {
            setOnlineUser(userIds);
        })
    }

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;
            checkAuth();
        }
    }, [token]);

    const value = {
        axios,
        authUser,
        onlineUser,
        socket,
        login,
        logout,
        updateProfile
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}