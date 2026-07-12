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

const rooms = {};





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

      socket.join(data.roomId);

      socket.roomId = data.roomId;

      if (!rooms[data.roomId]) {

       rooms[data.roomId] = [];

     }

      console.log(data.name + " joined room " + data.roomId);

      const assignedColor = colors[colorIndex];

     colorIndex = (colorIndex + 1) % colors.length;
        // onlineUsers.push({
           // id: socket.id,
            //name: data.name,
            //color: assignedColor

        //});

        //console.log(onlineUsers);

        //io.emit("onlineUsers", onlineUsers);

        rooms[data.roomId].push({

    id: socket.id,

    name: data.name,

    color: assignedColor

});
   console.log("Current Rooms:");
   console.log(rooms);

   socket.emit("userInfo", {
    id: socket.id,
    name: data.name,
    color: assignedColor
});

    io.to(data.roomId).emit("onlineUsers", rooms[data.roomId]);

        

    });

    socket.on("drawing", (data) => {

    socket.to(socket.roomId).emit("drawing", data);

   });
    socket.on("drawingEnd", () => {

   socket.to(socket.roomId).emit("drawingEnd");

   });

   socket.on("disconnect", () => {

    if (socket.roomId && rooms[socket.roomId]) {

        rooms[socket.roomId] = rooms[socket.roomId].filter(
            user => user.id !== socket.id
        );

        io.to(socket.roomId).emit(
            "onlineUsers",
            rooms[socket.roomId]
        );

        if (rooms[socket.roomId].length === 0) {

            delete rooms[socket.roomId];

        }


    }
    console.log("Current Rooms:");
    console.log(rooms);

});

    socket.on("cursorMove", (data) => {

    socket.to(socket.roomId).emit("cursorMove", data);

    
});




});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});