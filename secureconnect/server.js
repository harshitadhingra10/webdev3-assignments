require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { connectDB } = require("./secureconnect.mongodb");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

app.use(express.json());

const authRoutes = require("./routes/auth");
const noteRoutes = require("./routes/notes");

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// Socket.IO
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinRoom", (room) => {
        socket.join(room);
        console.log(socket.id, "joined room:", room);
    });

    socket.on("chatMessage", (data) => {
        console.log(data.username + ": " + data.message);

        io.to(data.room).emit("chatMessage", {
            username: data.username,
            message: data.message
        });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

connectDB().then(() => {
    server.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
});