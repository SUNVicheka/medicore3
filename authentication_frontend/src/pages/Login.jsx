// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");

  // Field-level error states
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();
  const { login, loading } = useAuth();

  // Regex patterns
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleLogin = async (e) => {
    e.preventDefault();

    // Reset errors
    setEmailError("");
    setPasswordError("");
    setMessage(null);

    let hasError = false;

    // Email validation
    if (!email.trim()) {
      setEmailError("Please enter your email address.");
      hasError = true;
    } else if (!emailRegex.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      hasError = true;
    }

    // Password validation
    if (!password) {
      setPasswordError("Please enter your password.");
      hasError = true;
    }

    if (hasError) return; // Stop if validation fails

    try {
      const result = await login(email.trim(), password);

      if (result.success) {
        setMessage("Login successful. Redirecting...");
        setMessageType("success");

        // Redirect to the main dashboard application with auth data
        setTimeout(() => {
          const authData = result.data;
          const params = new URLSearchParams({
            token: authData.token,
            refreshToken: authData.refreshToken,
            userId: authData.userId,
            firstName: authData.firstName,
            lastName: authData.lastName,
            role: authData.role,
            gender: authData.gender || ''
          });
          window.location.href = `http://localhost:4200/dashboard?${params.toString()}`;
        }, 1500);
      } else {
        setMessage(result.error || "Login failed. Please try again.");
        setMessageType("error");
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Unable to connect to server. Please try again.");
      setMessageType("error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md text-center transform transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
        {/* Logo */}
        <div className="mb-6">
          <div className="flex justify-center items-baseline mb-2">
            <div className="w-12 h-11 bg-blue-700 rounded-xl flex justify-center items-center text-white font-bold text-3xl mr-3">
              +
            </div>
            <h1 className="text-2xl font-bold text-gray-800">MediCore</h1>
          </div>
          <p className="text-sm text-gray-600 tracking-wide">
            Hospital Management System
          </p>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Login</h2>


        {/* Login Form */}
        <form onSubmit={handleLogin} noValidate>
          {/* Email */}
          <div className="flex flex-col mb-4">
            <div
              className={`flex items-center border rounded-lg px-4 py-3 ${
                emailError ? "border-red-500" : "border-gray-300"
              }`}
            >
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none bg-transparent text-gray-700 text-sm"
                aria-invalid={!!emailError}
              />
            </div>
            {emailError && (
              <p className="text-red-600 text-sm text-left mt-2">{emailError}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col mb-6">
            <div
              className={`flex items-center border rounded-lg px-4 py-3 relative ${
                passwordError ? "border-red-500" : "border-gray-300"
              }`}
            >
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full outline-none bg-transparent text-gray-700 text-sm"
                aria-invalid={!!passwordError}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-gray-500 hover:text-gray-700 bg-transparent border-none p-0 flex items-center justify-center focus:outline-none focus:ring-0"
              >
                <i
                  className={`bi ${
                    showPassword ? "bi-eye-slash" : "bi-eye"
                  } text-lg`}
                />
              </button>
            </div>
            {passwordError && (
              <p className="text-red-600 text-sm text-left mt-2">{passwordError}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading} //only disabled during server request
            className={`w-full py-3 rounded-lg text-base font-medium transition-transform duration-200 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-700 text-white hover:bg-blue-900 hover:scale-[1.02]"
            }`}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          {/* General Messages */}
          <div className="mt-4">
            {message && (
              <p
                className={`text-sm ${
                  messageType === "error"
                    ? "text-red-600 text-left"
                    : "text-green-600 text-center"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </form>

        {/* Links */}
        <div className="mt-4 space-y-2 text-center">
          <Link
            to="/forgot-password"
            className="block text-sm text-blue-700 hover:underline"
          >
            Forgot password?
          </Link>
          <div className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              to="/register/patient"
              className="text-blue-700 hover:underline"
            >
              Register as Patient
            </Link>
            {' '}or{' '}
            <Link
              to="/register/doctor"
              className="text-blue-700 hover:underline"
            >
              Register as Doctor
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
