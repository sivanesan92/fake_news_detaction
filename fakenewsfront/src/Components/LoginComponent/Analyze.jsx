import React, { useState } from "react";
import { useLocation,useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const Analyze = () => {
  const location = useLocation();

  // State to toggle visibility
  const navigate = useNavigate();

  // Data passed from backend
  const result = location.state?.result || "Inconclusive";
  const score = location.state?.score || 0;

  // Check the result type dynamically
  const isLikelyReal = result.toLowerCase().includes("real");
  const isLikelyFake = result.toLowerCase().includes("fake");

  // Dynamic color and icon
  const resultColor = isLikelyReal ? "#10b981" : isLikelyFake ? "#ef4444" : "#facc15";
  const ResultIcon = isLikelyReal ? FaCheckCircle : isLikelyFake ? FaTimesCircle : IoClose;

  return (
    <>
      <style>{`
        .analyze-container {
          height: 100vh;
          width: 100vw;
          background: url("https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1920&q=80") 
            no-repeat center center/cover;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          color: white;
          font-family: "Poppins", sans-serif;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 40, 0.7);
          backdrop-filter: blur(6px);
          z-index: 0;
        }

        .analyze-card {
          z-index: 2;
          text-align: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 50px 60px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          backdrop-filter: blur(15px);
          animation: fadeIn 1s ease-out;
          position: relative;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .close-btn {
          position: absolute;
          top: 15px;
          right: 20px;
          font-size: 1.8rem;
          color: #fff;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .close-btn:hover {
          color: #f87171;
        }

        .title {
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 15px;
          background: linear-gradient(90deg, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .result-icon {
          font-size: 4rem;
          color: ${resultColor};
          margin-bottom: 15px;
          animation: popIn 1s ease;
        }

        @keyframes popIn {
          0% { transform: scale(0); opacity: 0; }
          80% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); }
        }

        .result-text {
          font-size: 1.8rem;
          font-weight: 600;
          color: ${resultColor};
          margin-bottom: 30px;
        }

        .score-container {
          width: 250px;
          height: 250px;
          border-radius: 50%;
          border: 8px solid rgba(255, 255, 255, 0.2);
          position: relative;
          margin: 0 auto 30px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), rgba(0,0,0,0.2));
        }

        .score-fill {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: conic-gradient(
            ${resultColor} ${score * 3.6}deg,
            rgba(255,255,255,0.1) ${score * 3.6}deg
          );
          transform: rotate(-90deg);
        }

        .score-value {
          position: relative;
          font-size: 2rem;
          font-weight: 700;
          z-index: 2;
        }
      `}</style>

      <div className="analyze-container">
        <div className="overlay"></div>

        <div className="analyze-card">
          {/* Close icon */}
          <IoClose className="close-btn" onClick={() => navigate("/upload")} />

          <h1 className="title">🧠 Analysis Result</h1>

          <div className="result-icon">
            <ResultIcon />
          </div>

          <h2 className="result-text">
            {isLikelyReal
              ? "This news appears to be Likely Real ✅"
              : isLikelyFake
              ? "This news appears to be Likely Fake ❌"
              : "The analysis is Inconclusive ⚖️"}
          </h2>

          {/* Circular Scoreboard */}
          <div className="score-container">
            <div className="score-fill"></div>
            <div className="score-value">{score}%</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Analyze;
