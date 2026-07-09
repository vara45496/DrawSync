// Get the canvas element // A White Board
const canvas = document.getElementById("drawingCanvas");

// Get the 2D drawing context  // A Pencil to draw on that board
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const strokeWidth = document.getElementById("strokeWidth");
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

});

// When Mouse button Released
canvas.addEventListener("mouseup", function () {

    isDrawing = false;

});

