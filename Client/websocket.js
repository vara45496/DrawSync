const socket = io();

const usersList = document.getElementById("userList");

let previousPoint = null;

// Get the canvas
const remoteCanvas = document.getElementById("drawingCanvas");

// Get the pencil
const remoteCtx = canvas.getContext("2d");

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

    li.textContent = "🟢 " + user.name;

    usersList.appendChild(li);

});
});