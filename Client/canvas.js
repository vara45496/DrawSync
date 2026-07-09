// Get the canvas element // A White Board
const canvas = document.getElementById("drawingCanvas");
let currentTool = "brush";
// Get the 2D drawing context  // A Pencil to draw on that board
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const strokeWidth = document.getElementById("strokeWidth");
const brushBtn = document.getElementById("brushBtn");
const eraserBtn = document.getElementById("eraserBtn");
const clearBtn = document.getElementById("clearBtn");
ctx.lineWidth = 2;
ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.strokeStyle = "#000000";

colorPicker.addEventListener("input", function () {

    ctx.strokeStyle = colorPicker.value;

});

strokeWidth.addEventListener("input", function () {

    ctx.lineWidth = strokeWidth.value;

});

brushBtn.addEventListener("click", function () {
    currentTool = "brush";

    ctx.globalCompositeOperation = "source-over";

    ctx.strokeStyle = colorPicker.value;
});

eraserBtn.addEventListener("click", function () {
    currentTool = "eraser";

    ctx.globalCompositeOperation = "destination-out";

});


clearBtn.addEventListener("click", function () {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

});

// Variable to check whether the user is drawing
let isDrawing = false;

//When User pressed the Mouse Button
canvas.addEventListener("mousedown", function () {

    isDrawing = true;

    ctx.beginPath();

    ctx.moveTo(event.offsetX, event.offsetY);

});

// Mouse Movement
canvas.addEventListener("mousemove", function (event) {

    if (!isDrawing) {
        return;
    }

    ctx.lineTo(event.offsetX, event.offsetY);

    ctx.stroke();

    socket.emit("drawing", {
    x: event.offsetX,
    y: event.offsetY,

    color: ctx.strokeStyle,

    lineWidth: ctx.lineWidth,
    tool: currentTool

});

});

// When Mouse button Released
canvas.addEventListener("mouseup", function () {

    isDrawing = false;

     socket.emit("drawingEnd");

});

