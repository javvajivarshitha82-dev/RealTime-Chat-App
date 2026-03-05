const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

let messageHistory = [];
let onlineUsers = 0;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  onlineUsers++;
  io.emit("online_users", onlineUsers);

  socket.emit("chat_history", messageHistory);

  socket.on("send_message", (data) => {
    console.log("Message received:", data);
    messageHistory.push(data);
    io.emit("receive_message", data);
  });

  socket.on("clear_chat", () => {
    messageHistory = [];
    io.emit("chat_cleared");
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    onlineUsers--;
    io.emit("online_users", onlineUsers);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});