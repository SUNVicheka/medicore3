import React, { useState, useEffect } from "react";
import { appointmentAPI, patientAPI } from "../../services/apiService";

const ReceptionistStats = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    pendingAppointments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      // Fetch patients count
      const patientsResponse = await patientAPI.getPatients();
      const patientsData = patientsResponse.data || patientsResponse;
      const totalPatients = Array.isArray(patientsData) ? patientsData.length : 0;

      // Fetch appointments count
      const appointmentsResponse = await appointmentAPI.getAppointments();
      const appointmentsData = appointmentsResponse.data || appointmentsResponse;
      const appointments = Array.isArray(appointmentsData) ? appointmentsData : [];

      const totalAppointments = appointments.length;
      
      // Calculate today's appointments
      const today = new Date().toDateString();
      const todayAppointments = appointments.filter(apt => 
        new Date(apt.scheduledOn).toDateString() === today
      ).length;

      // Calculate pending appointments
      const pendingAppointments = appointments.filter(apt => 
        apt.status === 'Scheduled'
      ).length;

      setStats({
        totalPatients,
        totalAppointments,
        todayAppointments,
        pendingAppointments
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-lg animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {/* Total Patients */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Total Patients</p>
            <p className="text-3xl font-bold">{stats.totalPatients}</p>
          </div>
          <svg className="w-8 h-8 opacity-80" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
        </div>
      </div>

      {/* Total Appointments */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Total Appointments</p>
            <p className="text-3xl font-bold">{stats.totalAppointments}</p>
          </div>
          <svg className="w-8 h-8 opacity-80" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
          </svg>
        </div>
      </div>

      {/* Today's Appointments */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Today's Appointments</p>
            <p className="text-3xl font-bold">{stats.todayAppointments}</p>
          </div>
          <svg className="w-8 h-8 opacity-80" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
      </div>

      {/* Pending Appointments */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Pending</p>
            <p className="text-3xl font-bold">{stats.pendingAppointments}</p>
          </div>
          <svg className="w-8 h-8 opacity-80" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ReceptionistStats;
