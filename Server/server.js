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



let userCount = 1;

io.on("connection", (socket) => {

    console.log("A user connected!");

    onlineUsers.push({
    id: socket.id,
    name: "User " + userCount
});

userCount++;

    console.log(onlineUsers);

    io.emit("onlineUsers", onlineUsers);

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

    

});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});