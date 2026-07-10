const joinScreen = document.getElementById("joinScreen");
const app = document.getElementById("app");

const nameInput = document.getElementById("nameInput");
const joinBtn = document.getElementById("joinBtn");

let userName = "";

joinBtn.addEventListener("click", function () {

    if (nameInput.value.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    userName = nameInput.value.trim();

    joinApplication(userName);

    joinScreen.style.display = "none";

    app.style.display = "block";

});