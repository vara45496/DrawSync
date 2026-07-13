const joinScreen = document.getElementById("joinScreen");
const app = document.getElementById("app");

const nameInput = document.getElementById("nameInput");
const roomInput = document.getElementById("roomInput");
const createRoomBtn = document.getElementById("createRoomBtn");
const joinRoomBtn = document.getElementById("joinRoomBtn");
const copyRoomBtn = document.getElementById("copyRoomBtn");

let userName = "";

joinRoomBtn.addEventListener("click", function () {

    if (nameInput.value.trim() === "") {

        alert("Please enter your name!");

        return;

    }

    if (roomInput.value.trim() === "") {

        alert("Please enter Room ID!");

        return;

    }

   const roomId = roomInput.value.trim();

   enterRoom(roomId);

});

function enterRoom(roomId) {

    userName = nameInput.value.trim();

    joinApplication(userName, roomId);

    joinScreen.style.display = "none";

    app.style.display = "block";

    document.getElementById("currentRoom").textContent = roomId;

}


function generateRoomId() {

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let roomId = "";

    for (let i = 0; i < 6; i++) {

        const randomIndex = Math.floor(Math.random() * characters.length);

        roomId += characters[randomIndex];

    }

    return roomId;

}

createRoomBtn.addEventListener("click", function () {

    if (nameInput.value.trim() === "") {

        alert("Please enter your name!");

        return;

    }

    const roomId = generateRoomId();

    roomInput.value = roomId;

    document.getElementById("currentRoom").textContent = roomId;

    enterRoom(roomId);

});

copyRoomBtn.addEventListener("click", function(){

    navigator.clipboard.writeText(currentRoom.textContent);

    alert("Room ID Copied!");

});