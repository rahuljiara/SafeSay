import express from 'express'
import "dotenv/config";
import cors from 'cors'
import http from 'http'
import { Server } from 'socket.io';
import { connectDB } from './lib/db.js';
import userRouter from './routes/userRouter.js';
import messageRouter from './routes/messageRouter.js';


const app = express();
// socket.io support this http server not express server
const server = http.createServer(app);
// initialize secket.io server
export const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
})

// socket.io connection handler
export const userSocketMap = {}; // {userId: socketId}
io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    if (userId) userSocketMap[userId] = socket.id;
    console.log("User connected", userId);
    // emmet all online users
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("User disconnected", userId);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    })

})


//middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cors());


//api route
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);



// mongodb connection
await connectDB();

// Server Listening
const PORT_NO = process.env.PORT_NO || 3000;

server.listen(PORT_NO, () => {
    console.log(`Server Satarted at port ${PORT_NO}`);
})