import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
        localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-header">
          <h2>Connectly</h2>

          <button className="create-room-btn">
            + Create Room
          </button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search rooms..."
          />
        </div>

        <div className="rooms">

          <div className="room active">
            <div className="room-icon">J</div>

            <div className="room-info">
              <h4>Java Developers</h4>
              <p>12 members</p>
            </div>
          </div>

          <div className="room">
            <div className="room-icon">G</div>

            <div className="room-info">
              <h4>GSSOC</h4>
              <p>28 members</p>
            </div>
          </div>

          <div className="room">
            <div className="room-icon">C</div>

            <div className="room-info">
              <h4>College Friends</h4>
              <p>8 members</p>
            </div>
          </div>

        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </aside>


      {/* Room */}
      <main className="room-area">

        <header className="room-header">

          <div>
            <h2>Java Developers</h2>
            <p>12 members</p>
          </div>

          <button className="room-settings">
            
          </button>

        </header>


        {/* Messages */}

        <div className="messages">

          <div className="message">
            <div className="message-user">
              Rahul
            </div>

            <p>
              Has anyone solved the binary tree problem?
            </p>

            <span>10:30 AM</span>
          </div>


          <div className="message">
            <div className="message-user">
              Arjun
            </div>

            <p>
              Yeah, I used recursion for it.
            </p>

            <span>10:32 AM</span>
          </div>


          <div className="message own">
            <div className="message-user">
              You
            </div>

            <p>
              I'll try that approach.
            </p>

            <span>10:35 AM</span>
          </div>

        </div>


        {/* Message input */}

        <div className="message-input">

          <input
            type="text"
            placeholder="Message Java Developers..."
          />

          <button>
            Send
          </button>

        </div>

      </main>

    </div>
  );
}