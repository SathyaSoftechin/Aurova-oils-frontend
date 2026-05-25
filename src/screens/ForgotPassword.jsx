import "./Auth.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://18.61.100.138:8080";

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [mobile, setMobile] = useState("");
  const [otpArray, setOtpArray] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [timer, setTimer] = useState(60);
  const [resendEnabled, setResendEnabled] = useState(false);

  // ✅ TIMER
  useEffect(() => {
    let interval;

    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendEnabled(true);
    }

    return () => clearInterval(interval);
  }, [step, timer]);

  // ✅ SEND OTP
  const sendOtp = async () => {
    const res = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ mobile })
    });

    const text = await res.text();

    if (res.ok) {
      alert("OTP sent successfully");
      setStep(2);
      setTimer(60);
      setResendEnabled(false);
    } else {
      alert(text);
    }
  };

  // ✅ HANDLE OTP INPUT
  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otpArray];
    newOtp[index] = value;
    setOtpArray(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpArray[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const getOtp = () => otpArray.join("");

  // ✅ VERIFY OTP
  const verifyOtp = async () => {
    const otp = getOtp();

    if (otp.length !== 6) {
      alert("Enter complete OTP");
      return;
    }

    const res = await fetch(`${BASE_URL}/api/auth/verify-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ mobile, otp })
    });

    const text = await res.text();

    if (res.ok) {
      alert("OTP verified");
      setStep(3);
    } else {
      alert(text);
    }
  };

  // ✅ RESEND OTP
  const resendOtp = async () => {
    const res = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ mobile })
    });

    if (res.ok) {
      alert("OTP resent");
      setTimer(60);
      setResendEnabled(false);
    }
  };

  // ✅ CHANGE PASSWORD
  const changePassword = async () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const res = await fetch(`${BASE_URL}/api/auth/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        mobile,
        newPassword,
        confirmPassword
      })
    });

    const text = await res.text();

    if (res.ok) {
      alert("Password updated successfully");
      navigate("/");
    } else {
      alert(text);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-form">
          <h2>Forgot Password</h2>

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <label>Mobile Number</label>
              <input
                type="text"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />

              <button className="auth-btn" onClick={sendOtp}>
                Send OTP
              </button>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <label>Enter OTP</label>

              <div className="otp-box-container">
                {otpArray.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) =>
                      handleOtpChange(e.target.value, index)
                    }
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="otp-box"
                  />
                ))}
              </div>

              <button className="auth-btn" onClick={verifyOtp}>
                Verify OTP
              </button>

              <p className="timer">
                {timer > 0 ? `Resend in ${timer}s` : ""}
              </p>

              {resendEnabled && (
                <button className="resend-btn" onClick={resendOtp}>
                  Resend OTP
                </button>
              )}
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button className="auth-btn" onClick={changePassword}>
                Update Password
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;