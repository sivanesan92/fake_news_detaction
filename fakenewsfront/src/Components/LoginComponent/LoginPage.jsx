import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { validateUser } from "../../Services/LoginService";

const LoginPage = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const validateLogin = () => {
  let tempErrors = {};
  if (!loginData.username.trim()) tempErrors.username = "Username is required";
  if (!loginData.password.trim()) tempErrors.password = "Password is required";
  setErrors(tempErrors);

  if (Object.keys(tempErrors).length === 0) {
    validateUser(loginData.username, loginData.password)
      .then((response) => {
        const { token, user } = response;

        if (token) {
          alert("Login successful!");
          // Navigate based on your app logic
          navigate("/dashboard"); // or "/AdminMenu" etc.
        } else {
          alert("Invalid credentials");
        }
      })
      .catch((error) => {
        console.error(error);
        alert("Login failed. Please try again.");
      });
  }
};


  const goToRegister = () => {
    navigate("/Register");
  };

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .login-wrapper {
          height: 100vh;
          width: 100vw;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: "Poppins", sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* 🌄 Background image with gradient overlay */
        .login-wrapper::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background-image: 
            linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)),
            url("https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=1350&q=80");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          z-index: -2;
        }

        /* Optional animated gradient overlay */
        .login-wrapper::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(-45deg, rgba(13, 12, 29, 0.3), rgba(35, 41, 70, 0.4), rgba(79, 70, 229, 0.3), rgba(30, 144, 255, 0.3));
          background-size: 400% 400%;
          animation: gradientShift 15s ease infinite;
          z-index: -1;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          padding: 50px 40px;
          width: 380px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.37);
          border: 1px solid rgba(255, 255, 255, 0.18);
          text-align: center;
          color: white;
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 10px;
          color: #ffffff;
        }
        .subtitle {
          font-size: 0.95rem;
          color: #cfd8dc;
          margin-bottom: 30px;
        }

        .input-group {
          position: relative;
          margin-bottom: 20px;
        }

        .input-group input {
          width: 100%;
          padding: 12px 45px 12px 40px;
          border-radius: 10px;
          border: none;
          outline: none;
          background: rgba(255, 255, 255, 0.15);
          color: #fff;
          font-size: 1rem;
        }

        .input-group input::placeholder {
          color: #d1d1d1;
        }

        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #1e90ff;
          font-size: 1.1rem;
        }

        .toggle-password {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #1e90ff;
        }

        .btn-login {
          width: 100%;
          background: linear-gradient(135deg, #1e90ff, #4f46e5);
          border: none;
          border-radius: 10px;
          padding: 12px;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(30, 144, 255, 0.4);
          transition: all 0.3s ease;
        }

        .btn-login:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(79, 70, 229, 0.6);
        }

        .error {
          color: #ff6b6b;
          font-size: 0.8rem;
          margin-top: -10px;
          margin-bottom: 10px;
          text-align: left;
        }

        .register-text {
          margin-top: 20px;
          color: #cfd8dc;
          font-size: 0.9rem;
        }

        .link {
          color: #1e90ff;
          font-weight: 600;
          cursor: pointer;
        }
        .link:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="login-wrapper">
        <div className="login-card">
          <h1 className="title">Fake News Detector</h1>
          <p className="subtitle">Sign in to continue</p>

          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={loginData.username}
              onChange={handleChange}
            />
          </div>
          {errors.username && <p className="error">{errors.username}</p>}

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleChange}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {errors.password && <p className="error">{errors.password}</p>}

          <button onClick={validateLogin} className="btn-login">
            Login
          </button>

          <p className="register-text">
            Don’t have an account?{" "}
            <span onClick={goToRegister} className="link">
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginPage;

