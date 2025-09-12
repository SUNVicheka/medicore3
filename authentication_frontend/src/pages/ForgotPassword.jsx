// src/pages/ForgotPassword.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleReset = () => {
    setMessage(""); // reset

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    // Neutral success message (don’t reveal if email exists)
    setMessage(
    "If this email is registered, you’ll receive a reset link. Check your inbox or spam."
    );
    setMessageType("success");
    setEmail("");

    // Hide after 2 seconds (optional)
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 2500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md text-center transform transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
        
        {/* Logo Section */}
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
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Forgot Password
        </h2>

        {/* Email Input */}
        <div className="flex flex-col mb-4">
          <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-100">
            <span className="text-gray-500 mr-3 text-lg">&#9993;</span>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full outline-none bg-transparent text-gray-700 text-sm"
            />
          </div>
          {message && (
            <p
              className={`text-sm mt-2 ${
                messageType === "error"
                  ? "text-red-600 text-left"
                  : "text-green-600 text-left"
              }`}
            >
              {message}
            </p>
          )}
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="w-full bg-blue-700 text-white py-3 rounded-lg text-base font-medium hover:bg-blue-900 hover:scale-[1.02] transition-transform duration-200"
        >
          Send Reset Link
        </button>

        {/* Back to Login */}
        <Link
          to="/"
          className="block mt-4 text-sm text-blue-700 hover:underline"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
