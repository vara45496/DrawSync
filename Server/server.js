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

io.on("connection", (socket) => {

    console.log("A user connected!");

    socket.on("drawing", (data) => {

    socket.broadcast.emit("drawing", data);

   });
    socket.on("drawingEnd", () => {

    socket.broadcast.emit("drawingEnd");

   });

    socket.on("disconnect", () => {

        console.log("User disconnected!");

    });

    

});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});