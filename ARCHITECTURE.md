# DrawSync Architecture

## Overview

DrawSync follows a client-server architecture using Socket.IO for real-time communication.

The client is responsible for capturing user input, rendering the canvas, and displaying updates received from the server.

The server acts as the central authority that manages rooms, connected users, drawing history, and synchronization between all connected clients.

---

# System Architecture

```
                  +----------------------+
                  |      Browser         |
                  |  HTML / CSS / JS     |
                  +----------+-----------+
                             |
                             | Socket.IO
                             |
                  +----------v-----------+
                  |      Node.js         |
                  |   Express Server     |
                  +----------+-----------+
                             |
            +----------------+----------------+
            |                                 |
      Room Management                 Drawing State
      (rooms.js)                   (drawing-state.js)
            |                                 |
            +----------------+----------------+
                             |
                    Synchronize Clients
```

---

# Data Flow

The following steps describe how a drawing action is synchronized.

1. A user presses the mouse button and starts drawing.
2. The client captures mouse coordinates.
3. Drawing events are sent to the server using Socket.IO.
4. The server forwards drawing events to every user in the same room.
5. Each connected client receives the event and updates its own canvas.
6. When the drawing is completed, the stroke is stored in the room's drawing history.

This process keeps every user's canvas synchronized.

---

# Room Management

Every collaborative session has a unique Room ID.

The server stores room information in memory.

Each room contains:

- Connected users
- Drawing history
- Redo history

Example:

```
Room
 ├── Users
 ├── Strokes
 └── Redo Stack
```

Users only receive updates from the room they have joined.

This prevents drawing data from being shared with unrelated rooms.

---

# WebSocket Events

## Client → Server

| Event | Description |
|--------|-------------|
| join | Join a drawing room |
| drawing | Send drawing coordinates |
| drawingEnd | Notify that drawing has finished |
| strokeComplete | Store completed stroke |
| cursorMove | Send cursor position |
| undo | Undo previous stroke |
| redo | Restore previous stroke |
| clearCanvas | Clear current canvas |

---

## Server → Client

| Event | Description |
|--------|-------------|
| drawing | Receive drawing updates |
| drawingEnd | End current path |
| drawingHistory | Receive complete drawing history |
| onlineUsers | Update user list |
| userInfo | Send assigned user information |
| cursorMove | Receive live cursor position |

---

# Drawing History

Each completed drawing stroke is stored on the server.

Instead of saving individual pixels, the application stores drawing information such as:

- Tool
- Color
- Stroke Width
- List of Points

Whenever a new user joins the room, the server sends the complete drawing history.

The client redraws the entire canvas using the stored strokes.

This keeps new users synchronized with the current state of the canvas.

---

# Undo and Redo Strategy

Undo and Redo are implemented using two data structures.

```
Strokes
Redo Stack
```

Undo Process:

1. Remove the latest stroke from the strokes list.
2. Store the removed stroke in the redo stack.
3. Broadcast the updated drawing history.

Redo Process:

1. Remove the latest stroke from the redo stack.
2. Add it back to the strokes list.
3. Broadcast the updated drawing history.

Whenever a new stroke is drawn after an Undo operation, the redo stack is cleared.

This matches the behavior of common drawing applications.

---

# Performance Decisions

The following design decisions were made to keep the application efficient.

- Drawing events are streamed instead of repeatedly sending the full canvas.
- Only users inside the same room receive drawing updates.
- The canvas is redrawn only when required.
- Drawing history stores strokes instead of images.
- Socket.IO is used to simplify real-time communication.

---

# Conflict Resolution

Multiple users can draw at the same time.

The server processes incoming drawing events in the order they are received.

Every client receives the same sequence of events, keeping all canvases synchronized.

---

# Future Improvements

Possible improvements include:

- Touch support
- Shape drawing tools
- Saving sessions to a database
- User authentication
- Export canvas as an image
- Better mobile responsiveness

---

# Conclusion

DrawSync uses a simple client-server architecture to provide a synchronized collaborative drawing experience.

By storing drawing history on the server and broadcasting updates through Socket.IO, every connected user maintains the same canvas state while supporting room-based collaboration and global Undo/Redo functionality.