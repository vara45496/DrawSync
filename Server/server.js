const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

// Serve the Client folder
//Whenever someone visits the website, send them the files inside the Client folder.
app.use(express.static("Client"));

const PORT = 3000;

let onlineUsers = [];



const colors = [
    "#3498db", // Blue
    "#e74c3c", // Red
    "#2ecc71", // Green
    "#f39c12", // Orange
    "#9b59b6", // Purple
    "#1abc9c", // Cyan
    "#e91e63", // Pink
    "#795548"  // Brown
];

let colorIndex = 0;

io.on("connection", (socket) => {

    console.log("A user connected!");

    socket.on("join", (data) => {
      const assignedColor = colors[colorIndex];

     colorIndex = (colorIndex + 1) % colors.length;
        onlineUsers.push({
            id: socket.id,
            name: data.name,
            color: assignedColor

        });

        console.log(onlineUsers);

        io.emit("onlineUsers", onlineUsers);

        socket.emit("userInfo", {
    id: socket.id,
    name: data.name,
    color: assignedColor
});

    });

    socket.on("drawing", (data) => {

    socket.broadcast.emit("drawing", data);

   });
    socket.on("drawingEnd", () => {

    socket.broadcast.emit("drawingEnd");

   });

    socket.on("disconnect", () => {

         onlineUsers = onlineUsers.filter(user => user.id !== socket.id);

    console.log(onlineUsers);

    io.emit("onlineUsers", onlineUsers);

    });

    socket.on("cursorMove", (data) => {

    socket.broadcast.emit("cursorMove", data);

    
});




});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});