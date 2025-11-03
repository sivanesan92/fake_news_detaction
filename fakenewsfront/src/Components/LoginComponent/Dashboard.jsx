import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload, FaRobot, FaSignOutAlt } from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) {
      setUserName(storedName.split(" ")[0]); // Show only first name
    }
  }, []);

  const handleUpload = () => navigate("/upload");
  const handleChatbot = () => navigate("/chatbot");
  const handleLogout = () => {
    alert("Logged out successfully!");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 15px rgba(255, 255, 255, 0.4); }
          50% { box-shadow: 0 0 30px rgba(0, 123, 255, 0.7); }
        }

        .dashboard-container {
          height: 100vh;
          width: 100vw;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background-image: url("https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          font-family: 'Poppins', sans-serif;
          color: white;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.55);
          z-index: 0;
        }

        .top-bar {
          position: absolute;
          top: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 50px;
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 2;
        }

        .app-title {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(90deg, #93c5fd, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logout-top-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 18px;
          border-radius: 10px;
          background: linear-gradient(135deg, #ef4444, #b91c1c);
          font-weight: 600;
          color: white;
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4);
          transition: all 0.3s ease;
          animation: glowPulse 3s infinite;
        }

        .logout-top-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(239, 68, 68, 0.6);
        }

        .dashboard-box {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 40px 50px;
          text-align: center;
          max-width: 700px;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
          animation: fadeInUp 1s ease-out;
          z-index: 2;
        }

        .dashboard-box h1 {
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 20px;
          color: #fff;
          text-shadow: 0 2px 10px rgba(0,0,0,0.6);
        }

        .dashboard-box p {
          font-size: 1.1rem;
          color: #e5e7eb;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .nav-section {
          display: flex;
          justify-content: center;
          gap: 25px;
          flex-wrap: wrap;
          animation: fadeInUp 1.5s ease-out;
        }

        .nav-button {
          display: flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          padding: 14px 24px;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1rem;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(37, 99, 235, 0.4);
        }

        .nav-button:hover {
          transform: translateY(-5px);
          background: linear-gradient(135deg, #1e3a8a, #6d28d9);
          box-shadow: 0 6px 30px rgba(99, 102, 241, 0.6);
        }

        @media (max-width: 768px) {
          .dashboard-box {
            width: 90%;
            padding: 25px;
          }
          .top-bar {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>

      <div className="dashboard-container">
        <div className="overlay"></div>

        {/* Top Navigation Bar */}
        <div className="top-bar">
          <h1 className="app-title">Fake News Detection Portal</h1>
          <button className="logout-top-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>

        {/* Center Section */}
        <div className="dashboard-box">
          <h1>
            Welcome {userName ? userName : "User"} 👋
          </h1>
          <p>
            Identify and analyze news authenticity using AI.  
            You can upload news or chat with our AI assistant.
          </p>

          {/* Navigation Buttons */}
          <div className="nav-section">
            <div className="nav-button" onClick={handleUpload}>
              <FaUpload /> Upload News
            </div>
            <div className="nav-button" onClick={handleChatbot}>
              <FaRobot /> Chatbot
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;