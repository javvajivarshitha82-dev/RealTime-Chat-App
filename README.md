# Real-Time Chat Application 💬

## Project Title

Real-Time Chat Application using **React, Node.js, Express, and Socket.IO**

## Description

This project is a **Real-Time Chat Application** that allows multiple users to communicate instantly through a web interface. The application uses **WebSockets with Socket.IO** to send and receive messages without refreshing the page.

The frontend is developed using **React.js**, while the backend server is built with **Node.js and Express.js**.

This project demonstrates real-time communication between users and includes several interactive features such as online user tracking, typing indicators, and dark mode.

---

## Features

* Real-time messaging
* Multiple users can chat simultaneously
* Online user counter
* Typing indicator
* Chat history display
* Clear chat option
* Dark mode toggle
* Automatic scroll to latest message
* Username based message identification

---

## Technologies Used

Frontend:

* React.js
* Socket.IO Client
* CSS

Backend:

* Node.js
* Express.js
* Socket.IO
* CORS

---

## Project Structure

```
codetech-task-2
│
├── client
│   ├── node_modules
│   ├── public
│   │   └── index.html
│   │
│   └── src
│       ├── App.js
│       ├── App.css
│       └── index.js
│
├── server
│   ├── node_modules
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## Installation Steps

### 1. Clone the Repository

```
git clone https://github.com/yourusername/codetech-task-2.git
```

### 2. Navigate to Project Folder

```
cd codetech-task-2
```

---

## Backend Setup

Navigate to server folder:

```
cd server
```

Install dependencies:

```
npm install
```

Start the server:

```
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

## Frontend Setup

Open another terminal and go to client folder:

```
cd client
```

Install dependencies:

```
npm install
```

Start the React application:

```
npm start
```

Application will run on:

```
http://localhost:3000
```

---

## How It Works

1. User enters a username.
2. User types a message in the chat box.
3. The message is sent to the server using Socket.IO.
4. The server broadcasts the message to all connected users.
5. All users instantly see the message without refreshing the page.

---

## Output

The application displays:

* Chat interface
* Username input
* Message box
* Send button
* Online users counter
* Dark mode option

Multiple browser tabs can be opened to simulate multiple users chatting in real time.

---

## Future Enhancements

* Private messaging
* User authentication
* Emoji support
* Message timestamps with date
* File sharing
* Chat rooms

