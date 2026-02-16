import React, { useState } from "react";
import "./Login.css";
import logo from "../assets/icon/logo.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Login berhasil!");
        window.location.href = "/dashboard";
      } else {
        alert(data.message || "Email atau password salah!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat login!");
    }
  };

  return (
    <div className="login-page">
      <div className="top-logo">
        <img src={logo} alt="GateSmart Logo" />
      </div>

      <div className="login-box">
        <h3>Admin Login</h3>
        <p>Halo, masukkan data Anda di sini untuk masuk ke dashboard.</p>

        <form onSubmit={handleLogin}>

          {/* ===== EMAIL ===== */}
          <label>Email</label>
          <div className="input-group">
            <input
              type="email"
              placeholder="johndoe@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* ===== PASSWORD ===== */}
          <label>Password</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="extra-links">
            <a href="#">Lupa Password?</a>
          </div>

          <button type="submit" className="btn-login">
            Login
          </button>

          <p className="register-link">
            Belum memiliki akun? <a href="#">Daftar sekarang</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
