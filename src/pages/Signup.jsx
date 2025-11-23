import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  // -----------------------------
  // ✅ Handle Input Change
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-wise error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // -----------------------------
  // ✅ Form Validation
  // -----------------------------
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -----------------------------
  // ✅ Handle Submit + Backend Integration
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    if (!validateForm()) return;

    try {
      const response = await fetch("https://yxyavjtknmpcxnvi-5000.bytexl.net/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      // ✅ Backend error handling
      if (!response.ok) {
        setApiError(data.error || "Signup failed. Try again.");
        return;
      }

      // ✅ Store user data locally (optional)
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Redirect to login
      navigate("/login");

    } catch (err) {
      setApiError("Network error. Try again later.");
    }
  };

  return (
    <div className="signup-page">
      
      {/* ✅ Left Section */}
      <div className="signup-left">
        <h2>Welcome!</h2>
        <div className="emoji">😊</div>
      </div>

      {/* ✅ Right Section */}
      <div className="signup-right">
        <div className="form-container">
          <h2>Create Your Account</h2>

          {apiError && <p className="error-text">{apiError}</p>}

          <form onSubmit={handleSubmit}>

            {/* Username */}
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className={errors.username ? "error" : ""}
            />
            {errors.username && <p className="error-text">{errors.username}</p>}

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}

            {/* Password */}
            <input
              type="password"
              name="password"
              placeholder="Password (min 6 chars)"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error" : ""}
            />
            {errors.password && <p className="error-text">{errors.password}</p>}

            {/* Confirm Password */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={errors.confirmPassword ? "error" : ""}
            />
            {errors.confirmPassword && (
              <p className="error-text">{errors.confirmPassword}</p>
            )}

            {/* Terms Checkbox */}
            <label className="checkbox-label">
              <input type="checkbox" required /> I agree to the{" "}
              <a href="#">Terms & Conditions</a>
            </label>

            {/* Signup Button */}
            <button type="submit" className="signup-button">
              Sign Up
            </button>

            {/* Back to Login */}
            <button
              type="button"
              className="back-button"
              onClick={() => navigate("/login")}
            >
              Back to Login
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
