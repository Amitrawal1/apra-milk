import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const sendOtp = async () => {
    await axios.post("http://localhost:8000/api/auth/send-otp", { phone });
    alert("OTP sent! Check backend terminal.");
    setStep(2);
  };

  const verifyOtp = async () => {
    const res = await axios.post(
      "http://localhost:8000/api/auth/verify-otp",
      { phone, otp }
    );

    localStorage.setItem("token", res.data.token);
    navigate("/");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Admin Login</h2>

      {step === 1 && (
        <>
          <input
            type="text"
            placeholder="Enter phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}
    </div>
  );
}

export default Login;
