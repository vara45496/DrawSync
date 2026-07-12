const socket = io();

const usersList = document.getElementById("userList");

const remoteCursor = document.getElementById("remoteCursor");

let previousPoint = null;

let myName = "";

let myColor = "";

// Get the canvas
const remoteCanvas = document.getElementById("drawingCanvas");

// Get the pencil
const remoteCtx = remoteCanvas.getContext("2d");

const remoteCursors = {};

const remoteCursorContainer = document.getElementById("remoteCursors");

function redrawCanvas(strokes) {

    remoteCtx.clearRect(0, 0, remoteCanvas.width, remoteCanvas.height);

    strokes.forEach((stroke) => {

        remoteCtx.save();

        if (stroke.tool === "eraser") {

            remoteCtx.globalCompositeOperation = "destination-out";

        } else {

            remoteCtx.globalCompositeOperation = "source-over";

        }

        remoteCtx.strokeStyle = stroke.color;

        remoteCtx.lineWidth = stroke.lineWidth;

        remoteCtx.lineCap = "round";

        remoteCtx.lineJoin = "round";

        remoteCtx.beginPath();

        const points = stroke.points;

        if (points.length === 0) return;

        remoteCtx.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length; i++) {

            remoteCtx.lineTo(points[i].x, points[i].y);

        }

        remoteCtx.stroke();

        remoteCtx.restore();

    });

}

socket.on("connect", () => {
    console.log("Connected to server!");
});

socket.on("drawing", (data) => {

    if (previousPoint === null) {

        previousPoint = data;
        return;

    }
    remoteCtx.save();

    if (data.tool === "eraser") {

    remoteCtx.globalCompositeOperation = "destination-out";

} else {

    remoteCtx.globalCompositeOperation = "source-over";

}
    remoteCtx.strokeStyle = data.color;

remoteCtx.lineWidth = data.lineWidth;

remoteCtx.lineCap = "round";

remoteCtx.lineJoin = "round";



    remoteCtx.beginPath();

    remoteCtx.moveTo(previousPoint.x, previousPoint.y);

    remoteCtx.lineTo(data.x, data.y);

    remoteCtx.stroke();

    remoteCtx.restore();

    previousPoint = data;

});

socket.on("drawingEnd", () => {

    previousPoint = null;

});

socket.on("onlineUsers", (users) => {

    usersList.innerHTML = "";

   users.forEach((user) => {

    const li = document.createElement("li");

    li.textContent =  user.name;
    li.style.color = user.color;
    usersList.appendChild(li);

   });
});

socket.on("cursorMove", (data) => {

  

if (!remoteCursors[data.id]) {

    const cursor = document.createElement("div");

    cursor.className = "remoteCursor";

    cursor.textContent = data.name;

    cursor.style.color = data.color;

    remoteCursorContainer.appendChild(cursor);

    remoteCursors[data.id] = cursor;

}

  remoteCursors[data.id].style.left = data.x + "px";

  remoteCursors[data.id].style.top = data.y + "px";

});

socket.on("userInfo", (data) => {

    myName = data.name;

    myColor = data.color;

});

socket.on("drawingHistory", (strokes) => {

    redrawCanvas(strokes);

});

function joinApplication(name, roomId) {

    socket.emit("join", {

        name: name,
        roomId: roomId

    });

}