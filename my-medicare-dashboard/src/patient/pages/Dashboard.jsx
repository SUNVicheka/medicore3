import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import WelcomeCard from "../components/WelcomeCard.jsx";
import InfoCards from "../../common/InfoCards.jsx";
import MedicationLookup from "../../common/MedicationLookup.jsx";
import AppointmentsTable from "../components/AppointmentsTable.jsx";
import BillingHistoryTable from "../components/BillingHistoryTable.jsx";

// This component will represent the main dashboard view for patients.
const Dashboard = () => {
  const { user } = useAuth();
  
  // Static sample data for patient appointments
  const staticAppointments = [
    {
      id: 1,
      name: user?.firstName ? `${user.firstName} ${user.lastName}` : "John Smith",
      date: "01/15/2024",
      time: "10:00 AM",
      status: "Scheduled",
      situation: "alert",
      reason: "Regular checkup",
      avatar: "https://placehold.co/40x40/ADD8E6/000000?text=JS"
    },
    {
      id: 2,
      name: user?.firstName ? `${user.firstName} ${user.lastName}` : "John Smith",
      date: "01/20/2024",
      time: "02:30 PM",
      status: "Confirmed",
      situation: "check",
      reason: "Follow-up consultation",
      avatar: "https://placehold.co/40x40/90EE90/000000?text=JS"
    },
    {
      id: 3,
      name: user?.firstName ? `${user.firstName} ${user.lastName}` : "John Smith",
      date: "01/25/2024",
      time: "09:15 AM",
      status: "Scheduled",
      situation: "alert",
      reason: "Annual physical",
      avatar: "https://placehold.co/40x40/DDA0DD/000000?text=JS"
    }
  ];

  const [appointments, setAppointments] = useState(staticAppointments);
  const [billingHistory, setBillingHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Generate sample billing history based on appointments
  const generateBillingHistory = (appointments) => {
    const billingData = appointments.map((appointment, index) => {
      // Use appointment ID for consistent billing amounts
      const baseAmount = 100 + (appointment.id * 25); // Consistent amounts: 100, 125, 150, etc.
      const amount = baseAmount + (index * 10); // Add variation based on index
      
      return {
        id: appointment.id,
        name: appointment.name,
        type: appointment.reason || "General Consultation",
        amount: amount.toFixed(2),
        sendDate: new Date(Date.now() - (index + 1) * 24 * 60 * 60 * 1000).toLocaleDateString(),
        dueDate: new Date(Date.now() + (index + 1) * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        recipient: "Dr. Smith", // This would come from doctor data in real implementation
        status: index % 2 === 0 ? "Paid" : "Pending" // Alternating status for variety
      };
    });
    
    setBillingHistory(billingData);
  };

  useEffect(() => {
    // Generate billing history from static appointments
    generateBillingHistory(appointments);
  }, [appointments]);
  if (loading) {
    return (
      <div className="p-8 w-full">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    // The p-8 and w-full classes ensure proper padding and width within the main content area
    <div className="p-8 w-full">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <WelcomeCard />
      <InfoCards appointments={appointments} billingHistory={billingHistory} />
      <MedicationLookup />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AppointmentsTable appointments={appointments} />
        <BillingHistoryTable billingHistory={billingHistory} />
      </div>
    </div>
  );
};

export default Dashboard;
