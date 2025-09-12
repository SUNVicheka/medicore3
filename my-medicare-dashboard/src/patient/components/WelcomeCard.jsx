import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import doctorImage from "../../assets/doctor.png"; // Path is correct if doctor.png is in src/assets/

const WelcomeCard = () => {
  const { user } = useAuth();
  
  // Get current time to determine greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  // Get appropriate title based on gender
  const getTitle = () => {
    if (user?.gender === 'FEMALE') return "Ms.";
    if (user?.gender === 'MALE') return "Mr.";
    return "";
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6 rounded-2xl shadow-lg mb-8 flex items-center justify-between">
      <div>
        <p className="text-lg mb-1">{getGreeting()},</p>
        <h2 className="text-4xl font-extrabold mb-2">
          {getTitle()} {user?.firstName || 'Patient'}
        </h2>
        <p className="text-xl">Welcome to your dashboard.</p>
      </div>
      {/* Using the imported image variable */}
      <img
        src={doctorImage}
        alt="Doctor Illustration"
        className="w-32 h-32 object-contain rounded-full"
      />
    </div>
  );
};

export default WelcomeCard;
