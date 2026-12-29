import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const navigate = useNavigate();

  const [currentUserId, setCurrentUserId] = useState("");
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    if (!selectedConversation) return;

    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:8080/api/messages/${selectedConversation._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (response.ok) {
          setMessages(data.messages);
        } else {
          console.log(data.message);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [selectedConversation]);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const token = localStorage.getItem("token");

        const userResponse = await fetch(
          "http://localhost:8080/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const userData = await userResponse.json();

        if (!userResponse.ok) {
          console.log(userData.message);
          return;
        }

        setCurrentUserId(userData.user._id);

        const response = await fetch(
          "http://localhost:8080/api/conversations",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (response.ok) {
          setConversations(data.conversations);
        } else {
          console.log(data.message);
        }
      } catch (error) {
        console.error("Error fetching conversations:", error);
      }
    };

    fetchConversations();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getOtherParticipant = (conversation) => {
    return conversation.participants.find(
      (participant) => participant._id !== currentUserId,
    );
  };

  const handleSend = async () => {
    if (!messageInput.trim() || !selectedConversation) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversationId: selectedConversation._id,
          content: messageInput,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessageInput("");

        const messagesResponse = await fetch(
          `http://localhost:8080/api/messages/${selectedConversation._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const messagesData = await messagesResponse.json();

        if (messagesResponse.ok) {
          setMessages(messagesData.messages);
        }
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Connectly</h2>

          <button className="create-room-btn">+ Create Room</button>
        </div>

        <div className="search-box">
          <input type="text" placeholder="Search conversations..." />
        </div>

        <div className="rooms">
          {conversations.map((conversation) => {
            const otherUser = getOtherParticipant(conversation);

            return (
              <div
                className={`room ${
                  selectedConversation?._id === conversation._id ? "active" : ""
                }`}
                key={conversation._id}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="room-icon">
                  {otherUser?.name?.charAt(0).toUpperCase() || "?"}
                </div>

                <div className="room-info">
                  <h4>{otherUser?.name || "Unknown User"}</h4>
                  <p>Personal Chat</p>
                </div>
              </div>
            );
          })}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Chat Area */}
      <main className="room-area">
        <header className="room-header">
          <div>
            <h2>
              {selectedConversation
                ? getOtherParticipant(selectedConversation)?.name ||
                  "Unknown User"
                : "Select a conversation"}
            </h2>

            <p>
              {selectedConversation ? "Personal Chat" : "Your conversations"}
            </p>
          </div>

          <button className="room-settings"></button>
        </header>

        {/* Messages */}
        <div className="messages">
          {selectedConversation &&
            messages.map((message) => (
              <div
                className={`message ${
                  message.sender._id === currentUserId ? "own" : ""
                }`}
                key={message._id}
              >
                <div className="message-user">
                  {message.sender._id === currentUserId
                    ? "You"
                    : message.sender.name}
                </div>

                <p>{message.content}</p>

                <span>
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            ))}

          {!selectedConversation && (
            <p>Select a conversation to view messages.</p>
          )}

          {selectedConversation && messages.length === 0 && (
            <p>No messages yet. Start the conversation!</p>
          )}
        </div>

        {/* Message Input */}
        <div className="message-input">
          <input
            type="text"
            placeholder={
              selectedConversation
                ? `Message ${getOtherParticipant(selectedConversation)?.name || "user"}...`
                : "Select a conversation first"
            }
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            disabled={!selectedConversation}
          />

          <button
            onClick={handleSend}
            disabled={!selectedConversation || !messageInput.trim()}
          >
            Send
          </button>
        </div>
      </main>
    </div>
  );
}
