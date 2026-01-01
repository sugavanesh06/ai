import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Otp.css";

const Otp = () => {
  const navigate = useNavigate();
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    if (e.target.value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const verifyOtp = () => {
    alert("Account verified successfully!");
    navigate("/");
  };

  return (
    <div className="otp-wrapper">
      <div className="otp-card">

        <h1>VERIFY YOUR ACCOUNT</h1>
        <p>
          A One-Time Password has been sent to your email address.
          Please enter it below
        </p>

        <div className="otp-inputs">
          {[0, 1, 2, 3].map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength="1"
              ref={(el) => (inputs.current[i] = el)}
              onChange={(e) => handleChange(e, i)}
            />
          ))}
        </div>

        <button onClick={verifyOtp}>VERIFY</button>

        <div className="otp-footer">
          <span className="resend">Resend OTP</span>
          <span className="change">Change Email</span>
        </div>

      </div>
    </div>
  );
};

export default Otp;
