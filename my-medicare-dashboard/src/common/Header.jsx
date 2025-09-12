import React from "react";
import { Menu, X, LogOut, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuth();

  const getRoleDisplayName = (role) => {
    const roleMap = {
      'PATIENT': 'Patient',
      'DOCTOR': 'Doctor',
      'RECEPTIONIST': 'Receptionist',
      'ADMIN': 'Administrator'
    };
    return roleMap[role] || role;
  };

  const getRoleColor = (role) => {
    const colorMap = {
      'PATIENT': 'bg-green-100 text-green-800',
      'DOCTOR': 'bg-blue-100 text-blue-800',
      'RECEPTIONIST': 'bg-purple-100 text-purple-800',
      'ADMIN': 'bg-red-100 text-red-800'
    };
    return colorMap[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    // Keep the header background dark blue
    <header className="flex justify-between items-center mb-8 bg-blue-800 p-4">
      {/* Hamburger Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="text-white p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Search Bar Section */}
      <div className="relative w-1/3">
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-10 pr-4 py-2 border border-blue-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-gray-800"
        />
        <svg
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      {/* User Info and Logout */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 text-white">
          <User size={20} />
          <span className="text-sm">
            {user?.firstName} {user?.lastName}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user?.role)}`}>
            {getRoleDisplayName(user?.role)}
          </span>
        </div>
        <button
          onClick={logout}
          className="text-white p-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
