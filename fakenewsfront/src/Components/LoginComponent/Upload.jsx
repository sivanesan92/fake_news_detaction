import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload, FaChartLine } from "react-icons/fa";
import axios from "axios";

const Upload = () => {
  const [newsText, setNewsText] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => setNewsText(e.target.result);
      reader.readAsText(file);
    }
  };

  // Handle analyze click
  const handleAnalyze = async () => {
    if (!newsText.trim()) {
      alert("Please upload a file or enter text to analyze.");
      return;
    }

    setLoading(true);
    try {
      // 🔹 Replace with your backend API endpoint
      const response = await axios.post("http://localhost:5000/api/news/analyze-text/", {
        text: newsText,
      });

      // Expecting backend response { result: "Real", score: number }
      const { result, score } = response.data;

      console.log(result,score);
      // Navigate to Analyze page with backend result
      navigate("/analyze", { state: { result, score } });
    } catch (error) {
      console.error("Error analyzing news:", error);
      alert("Failed to analyze news. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .upload-container {
          height: 100vh;
          width: 100vw;
          background: url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80")
            no-repeat center center/cover;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: "Poppins", sans-serif;
          position: relative;
          color: white;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 30, 0.65);
          backdrop-filter: blur(6px);
          z-index: 0;
        }

        .nav-btn {
          position: absolute;
          top: 20px;
          left: 20px;
          background: rgba(255, 255, 255, 0.15);
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          z-index: 2;
          transition: all 0.3s ease;
        }

        .nav-btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .upload-card {
          z-index: 2;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          padding: 40px;
          border-radius: 20px;
          width: 450px;
          text-align: center;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
          animation: fadeIn 0.8s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .upload-card h1 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 15px;
          background: linear-gradient(135deg, #38bdf8, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .upload-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .upload-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(79, 70, 229, 0.5);
        }

        textarea {
          width: 100%;
          height: 150px;
          border: none;
          border-radius: 10px;
          padding: 15px;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          resize: none;
          outline: none;
          margin-top: 10px;
          font-size: 1rem;
        }

        textarea::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        .analyze-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 12px 20px;
          margin-top: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .analyze-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.6);
        }

        .loading {
          margin-top: 10px;
          font-size: 0.95rem;
          color: #ddd;
        }
      `}</style>

      <div className="upload-container">
        <div className="overlay"></div>

        {/* Back to Dashboard */}
        <button className="nav-btn" onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        {/* Upload & Analyze Section */}
        <div className="upload-card">
          <h1>📰 Upload & Analyze News</h1>

          {/* Upload File */}
          <label htmlFor="fileUpload" className="upload-btn">
            <FaUpload /> Choose File
          </label>
          <input
            id="fileUpload"
            type="file"
            accept=".txt,.pdf"
            style={{ display: "none" }}
            onChange={handleFileUpload}
          />

          {fileName && <p>📄 {fileName}</p>}

          <p style={{ margin: "10px 0" }}>or enter news text below:</p>

          <textarea
            placeholder="Paste or type your news article here..."
            value={newsText}
            onChange={(e) => setNewsText(e.target.value)}
          />

          <button className="analyze-btn" onClick={handleAnalyze} disabled={loading}>
            <FaChartLine />
            {loading ? "Analyzing..." : "Analyze News"}
          </button>

          {loading && <p className="loading">Analyzing the news... Please wait ⏳</p>}
        </div>
      </div>
    </>
  );
};

export default Upload;
