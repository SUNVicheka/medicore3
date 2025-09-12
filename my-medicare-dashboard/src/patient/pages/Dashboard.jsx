import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { appointmentAPI, patientAPI } from "../../services/apiService";
import WelcomeCard from "../components/WelcomeCard.jsx";
import InfoCards from "../../common/InfoCards.jsx";
import MedicationLookup from "../../common/MedicationLookup.jsx";
import AppointmentsTable from "../components/AppointmentsTable.jsx";
import BillingHistoryTable from "../components/BillingHistoryTable.jsx";

// This component will represent the main dashboard view for patients.
const Dashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [billingHistory, setBillingHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch patient's appointments
  const fetchAppointments = async () => {
    try {
      const response = await appointmentAPI.getAppointments();
      const appointmentsData = response.data || response;
      
      if (Array.isArray(appointmentsData)) {
        // Filter appointments for current patient
        const patientAppointments = appointmentsData
          .filter(appointment => appointment.patientId === parseInt(user?.userId))
          .map(appointment => ({
            id: appointment.apptId,
            name: user?.firstName + " " + user?.lastName,
            date: new Date(appointment.scheduledOn).toLocaleDateString(),
            time: new Date(appointment.scheduledOn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: appointment.status || "Scheduled",
            situation: appointment.status === "Completed" ? "check" : 
                      appointment.status === "Cancelled" ? "x" : "alert",
            reason: appointment.reason || "General Consultation"
          }));
        
        setAppointments(patientAppointments);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
      setError("Failed to load appointments");
    }
  };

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
    const loadData = async () => {
      setLoading(true);
      await fetchAppointments();
      setLoading(false);
    };
    
    loadData();
  }, [user]);

  useEffect(() => {
    if (appointments.length > 0) {
      generateBillingHistory(appointments);
    }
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
