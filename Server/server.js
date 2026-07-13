const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

// Serve the Client folder
//Whenever someone visits the website, send them the files inside the Client folder.
app.use(express.static("Client"));

const PORT = process.env.PORT || 3000;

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

         rooms[data.roomId] = {
        users: [],
        strokes: [],
        redoStack: []

      };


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

        rooms[data.roomId].users.push({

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

    socket.emit("drawingHistory", rooms[data.roomId].strokes);

    io.to(data.roomId).emit("onlineUsers", rooms[data.roomId].users);

        

    });

    socket.on("drawing", (data) => {

    socket.to(socket.roomId).emit("drawing", data);

   });
    socket.on("drawingEnd", () => {

   socket.to(socket.roomId).emit("drawingEnd");

   });

   socket.on("strokeComplete", (stroke) => {

    rooms[socket.roomId].strokes.push(stroke);

    rooms[socket.roomId].redoStack = [];

    console.log("Stroke Saved");

    console.log(JSON.stringify(rooms[socket.roomId].strokes, null, 2));

});

   socket.on("undo", () => {

    if (!socket.roomId || !rooms[socket.roomId]) {
        return;
    }

    if (rooms[socket.roomId].strokes.length === 0) {
        return;
    }

    const removedStroke = rooms[socket.roomId].strokes.pop();

   rooms[socket.roomId].redoStack.push(removedStroke);

    io.to(socket.roomId).emit(
        "drawingHistory",
        rooms[socket.roomId].strokes
    );

});

   socket.on("redo", () => {

    if (!socket.roomId || !rooms[socket.roomId]) {
        return;
    }

    if (rooms[socket.roomId].redoStack.length === 0) {
        return;
    }

    const restoredStroke = rooms[socket.roomId].redoStack.pop();

    rooms[socket.roomId].strokes.push(restoredStroke);

    io.to(socket.roomId).emit(
        "drawingHistory",
        rooms[socket.roomId].strokes
    );

});

   socket.on("disconnect", () => {

    if (socket.roomId && rooms[socket.roomId]) {

        rooms[socket.roomId].users = rooms[socket.roomId].users.filter(
            user => user.id !== socket.id
        );

        io.to(socket.roomId).emit(
            "onlineUsers",
            rooms[socket.roomId].users
        );

        if (rooms[socket.roomId].users.length === 0) {

            delete rooms[socket.roomId];

        }


    }
    console.log("Current Rooms:");
    console.log(rooms);

});

    socket.on("cursorMove", (data) => {

    socket.to(socket.roomId).emit("cursorMove", data);

    
});

   socket.on("clearCanvas", () => {

    if (!socket.roomId || !rooms[socket.roomId]) {
        return;
    }

    rooms[socket.roomId].strokes = [];

    rooms[socket.roomId].redoStack = [];

    io.to(socket.roomId).emit(
        "drawingHistory",
        rooms[socket.roomId].strokes
    );

});




});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});