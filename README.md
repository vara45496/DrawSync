# DrawSync

## Live Demo

https://drawsync-vdbe.onrender.com

## Real-Time Collaborative Whiteboard

DrawSync is a real-time collaborative whiteboard application where multiple users can draw together on the same canvas. Users can create a room or join an existing room using a Room ID. All drawing actions are synchronized instantly using Socket.IO, allowing everyone in the same room to see updates in real time.

The project was built using HTML, CSS, JavaScript, Node.js, Express.js, Socket.IO, and the HTML5 Canvas API.

---

## Features

- Real-time collaborative drawing
- Room-based collaboration
- Brush tool
- Eraser tool
- Color picker
- Adjustable stroke width
- Live cursor tracking
- Online users list
- Global Undo
- Global Redo
- Global Clear Canvas
- Drawing history synchronization
- Automatic synchronization for users joining an existing room

---

## Technologies Used

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript
- HTML5 Canvas API

### Backend

- Node.js
- Express.js
- Socket.IO

---

## Project Structure


```
DrawSync/
│
├── Client/
│   ├── assets/
│   ├── index.html
│   ├── style.css
│   ├── canvas.js
│   ├── websocket.js
│   └── main.js
│
├── Server/
│   ├── server.js
│   ├── rooms.js
│   └── drawing-state.js
│
├── package.json
├── package-lock.json
├── README.md
├── ARCHITECTURE.md
└── .gitignore
```

---

## Installation

Clone the repository.

```bash
git clone <repository-url>
```

Install the required packages.

```bash
npm install
```

Start the application.

```bash
node Server/server.js
```

Open your browser and visit:

```
http://localhost:3000
```

---

## How to Test

1. Open the application in your browser.
2. Enter your name.
3. Click **Create Room**.
4. Copy the generated Room ID.
5. Open another browser window or another device.
6. Enter a different name and the same Room ID.
7. Click **Join Room**.
8. Both users can now draw together in real time.

You can test the following features:

- Brush
- Eraser
- Color Picker
- Stroke Width
- Live Cursor
- Undo
- Redo
- Clear Canvas

---

## WebSocket Events

### Client to Server

- join
- drawing
- drawingEnd
- strokeComplete
- undo
- redo
- clearCanvas
- cursorMove

### Server to Client

- drawing
- drawingEnd
- drawingHistory
- onlineUsers
- userInfo
- cursorMove

---

## How Undo and Redo Work

The server maintains the drawing history for every room.

- Every completed stroke is stored in the room's history.
- Undo removes the latest stroke from the history and moves it to a redo stack.
- Redo restores the most recently removed stroke.
- Whenever a new stroke is drawn after an Undo, the redo history is cleared.
- After every update, the server sends the latest drawing history to all users in the room so that everyone's canvas stays synchronized.

---

## Known Limitations

- The application is designed mainly for desktop browsers.
- Drawings are stored only in server memory and are cleared when the server restarts.
- User authentication is not implemented.
- Canvas sessions are not permanently stored.

---

## Future Improvements

Some features that can be added in future versions are:

- Shape drawing tools
- Mobile touch support
- Export canvas as an image
- Save and load drawing sessions
- User authentication
- Database support for persistent rooms

---

## Time Spent

Approximately 4 days.

---

## Author

**Vara Prasad**

This project was developed as part of the **Real-Time Collaborative Drawing Canvas** assignment.
