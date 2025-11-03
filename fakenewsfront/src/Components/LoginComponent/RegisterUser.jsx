import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerNewUser } from "../../Services/LoginService";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import { FaUser, FaLock, FaEnvelope, FaEye, FaEyeSlash } from "react-icons/fa";

const RegisterUser = () => {
  const [campusUser, setCampusUser] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCampusUser((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = (e) => {
    e.preventDefault();
    let tempErrors = {};
    let valid = true;

    if (!campusUser.name.trim()) {
      tempErrors.name = "Name required";
      valid = false;
    }
    if (!campusUser.username.trim()) {
      tempErrors.username = "Username required";
      valid = false;
    }
    if (!campusUser.password.trim()) {
      tempErrors.password = "Password required";
      valid = false;
    } else if (campusUser.password.length < 6) {
      tempErrors.password = "Min 6 characters";
      valid = false;
    }
    if (campusUser.password !== confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
      valid = false;
    }
    if (!emailPattern.test(campusUser.email)) {
      tempErrors.email = "Invalid email";
      valid = false;
    }

    setErrors(tempErrors);
    if (valid) handleRegister();
  };

  const handleRegister = () => {
    registerNewUser(campusUser).then(() => {
      alert("Registration successful! Please login.");
      navigate("/");
    });
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          overflow: hidden;
        }

        .register-page {
          height: 100vh;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          background-image: url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
        }

        .register-page::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(20, 20, 40, 0.85), rgba(30, 30, 60, 0.85));
          backdrop-filter: blur(10px);
        }

        .register-card {
          position: relative;
          z-index: 1;
          width: 380px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 40px 35px;
          box-shadow: 0 0 30px rgba(100, 150, 255, 0.3);
          backdrop-filter: blur(20px);
          color: #ffffff;
          animation: fadeUp 0.8s ease;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .register-card h2 {
          text-align: center;
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(90deg, #8ec5fc, #e0c3fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 25px;
        }

        .input-group {
          position: relative;
          margin-bottom: 22px;
        }

        .input-group input {
          width: 100%;
          padding: 12px 45px 12px 15px;
          border-radius: 10px;
          border: none;
          outline: none;
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          font-size: 1rem;
        }

        .input-group input::placeholder {
          color: #ccc;
        }

        .input-icon {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #9dbfff;
          font-size: 1.1rem;
          cursor: pointer;
        }

        .error {
          font-size: 0.8rem;
          color: #ff6b6b;
          margin-top: 4px;
        }

        .btn-register {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: none;
          font-size: 1rem;
          font-weight: 600;
          color: white;
          background: linear-gradient(135deg, #8ec5fc, #e0c3fc);
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(142, 197, 252, 0.4);
          transition: all 0.3s ease;
        }

        .btn-register:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(142, 197, 252, 0.7);
        }

        .login-link {
          text-align: center;
          margin-top: 18px;
          font-size: 0.9rem;
          color: #ddd;
        }

        .login-link span {
          color: #a9d1ff;
          cursor: pointer;
          font-weight: 600;
        }

        .login-link span:hover {
          text-decoration: underline;
        }

        input:focus {
          outline: 2px solid #a9d1ff;
          box-shadow: 0 0 10px rgba(169, 209, 255, 0.6);
        }

        @media (max-width: 480px) {
          .register-card {
            width: 90%;
            padding: 30px 25px;
          }
        }
      `}</style>

      <div className="register-page">
        <form className="register-card" onSubmit={validateForm}>
          <h2>Create Account</h2>

          {/* Name Input */}
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={campusUser.name}
              onChange={handleChange}
            />
            <FaUser className="input-icon" />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="input-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={campusUser.username}
              onChange={handleChange}
            />
            <FaUser className="input-icon" />
            {errors.username && <p className="error">{errors.username}</p>}
          </div>

          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={campusUser.password}
              onChange={handleChange}
            />
            <span
              className="input-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            <PasswordStrengthMeter password={campusUser.password} />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>

          <div className="input-group">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <span
              className="input-icon"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
            {errors.confirmPassword && (
              <p className="error">{errors.confirmPassword}</p>
            )}
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={campusUser.email}
              onChange={handleChange}
            />
            <FaEnvelope className="input-icon" />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <button type="submit" className="btn-register">
            Register
          </button>

          <p className="login-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>Sign In</span>
          </p>
        </form>
      </div>
    </>
  );
};

export default RegisterUser;