import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [typingUser, setTypingUser] = useState("");
  const [onlineUsers, setOnlineUsers] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const chatEndRef = useRef(null);

  const sendMessage = () => {
  if (message.trim() === "" || username.trim() === "") return;

  const sendMessage = () => {
  if (!username.trim()) {
    alert("Please enter username first");
    return;
  }

  if (!message.trim()) return;

  const messageData = {
    username: username,
    message: message,
    time: new Date().toLocaleTimeString(),
  };

  socket.emit("send_message", messageData);

  setMessage("");
};
const handleKeyPress = (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
};


  const clearChat = () => {
    socket.emit("clear_chat");
  };

useEffect(() => {
  socket.on("receive_message", (data) => {
    setMessageList((list) => [...list, data]);
  });
  
  socket.on("chat_history", (history) => {
    setMessageList(history);
  });

  socket.on("show_typing", (user) => {
    setTypingUser(`${user} is typing...`);
    setTimeout(() => setTypingUser(""), 2000);
  });

  socket.on("online_users", (count) => {
    setOnlineUsers(count);
  });

  socket.on("chat_cleared", () => {
    setMessageList([]);
  });

  return () => {
    socket.off("receive_message");
    socket.off("chat_history");
    socket.off("show_typing");
    socket.off("online_users");
    socket.off("chat_cleared");
  };
}, []);   // ✅ EMPTY dependency array
  return (
    <div className={darkMode ? "chat-container dark" : "chat-container"}>
      <h2>Advanced Real-Time Chat</h2>

      <p>Users Online: {onlineUsers}</p>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>

      <button onClick={clearChat}>Clear Chat</button>

      <input
        type="text"
        placeholder="Enter Username..."
        onChange={(e) => setUsername(e.target.value)}
      />

      <div className="chat-box">
        {messageList.map((msg, index) => (
          <div
            key={index}
            className={
              msg.username === username
                ? "message own"
                : "message other"
            }
          >
            <strong>{msg.username}</strong>
            <span> ({msg.time})</span>
            <p>{msg.message}</p>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <p className="typing">{typingUser}</p>

      <div className="input-area">
  <input
    type="text"
    placeholder="Type message..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    onKeyDown={handleKeyPress}
  />
  <button onClick={sendMessage}>Send</button>
</div>
    </div>
  );
}
}
export default App;