import "./Auth.css";
import oil from "../images/oil-login.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  const navigate = useNavigate();
  const [emailormobilenumber, setEmailOrMobileNumber] = useState("");
  const [password, setPassword] = useState("");

  const BASE_URL = "http://18.61.100.138:8080";

  const handleLogin = async () => {
    try {
      if (!emailormobilenumber || !password) {
        alert("Please enter both username and password");
        return;
      }

      //  Send login request
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: emailormobilenumber, // must match backend field
          password: password
        })
      });

      // Safe parsing to avoid crash if response is empty
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        console.error("Invalid JSON:", text);
        alert("Server returned invalid response");
        return;
      }

      console.log("LOGIN RESPONSE:", data);

      if (response.ok) {
        // STORE TOKEN
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        if (data.role === "ADMIN") {
          navigate("/dashboard");   // admin dashboard
        } else {
          navigate("/home");        // normal user
        }
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      console.log("GOOGLE TOKEN:", credentialResponse.credential);

      const res = await fetch(`${BASE_URL}/api/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          token: credentialResponse.credential
        })
      });

      if (!res.ok) {
        alert("Google login failed ❌");
        return;
      }

      const data = await res.json();

      console.log("JWT:", data.token);

      // Store token
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role || "USER");

      // Redirect
      navigate("/home");

    } catch (err) {
      console.error(err);
      alert("Google login error ❌");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-form">
          <h2>Welcome back!</h2>

          <div className="switch-buttons">
            <Link to="/signup">
              <button>Sign Up</button>
            </Link>
            <button className="active">LogIn</button>
          </div>

          <label>Email Id / Mobile</label>
          <input
            type="text"
            value={emailormobilenumber}
            onChange={(e) => setEmailOrMobileNumber(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="remember-row">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember me</label>
            </div>
            <p className="forgot" onClick={() => navigate("/forgot-password")}>Forgot Password?</p>
          </div>

          <button className="auth-btn" onClick={handleLogin}>
            LOGIN
          </button>

          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => console.log("Google Login Failed")}
            />
          </div>
        </div>

        <div className="auth-image">
          <img src={oil} alt="oil" />
        </div>
      </div>
    </div>
  );
}

export default Login;
