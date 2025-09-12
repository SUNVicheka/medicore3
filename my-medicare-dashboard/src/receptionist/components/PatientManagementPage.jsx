import React, { useState, useEffect } from "react";
import { patientAPI } from "../../services/apiService";
// Import specific Lucide React icons
import {
  BriefcaseMedical,
  CheckCircle,
  UserPlus,
  UserMinus,
  Search,
  Plus,
  Eye,
  CalendarPlus,
} from "lucide-react";

const PatientManagementPage = () => {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch patients from API
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        const response = await patientAPI.getPatients({ size: 500 });
        const patientsData = response.data || response;
        
        if (Array.isArray(patientsData)) {
          // Transform API data to match UI format
          const transformedPatients = patientsData.map((patient) => ({
            id: `pat${patient.patientId}`,
            name: patient.fullName || `${patient.firstName} ${patient.lastName}`,
            email: "See user account", // Email stored in users table, not patients table
            phone: patient.contactNumber || "No phone provided",
            lastVisit: patient.createdAt ? new Date(patient.createdAt).toISOString().slice(0, 10) : "N/A",
            status: patient.status || "Active",
            avatar: `https://placehold.co/40x40/add8e6/000000?text=${(patient.firstName || 'P')[0]}${(patient.lastName || 'T')[0]}`,
            patientId: patient.patientId,
            bloodGroup: patient.bloodGroup,
            allergies: patient.allergies,
            gender: patient.gender,
            city: patient.city,
            country: patient.country
          }));
          
          setPatients(transformedPatients);
        }
      } catch (err) {
        console.error("Error fetching patients:", err);
        setError("Failed to load patients");
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  // Calculate summary stats
  const totalPatients = patients.length;
  const activePatients = patients.filter((p) => p.status === "Active").length;
  const newPatientsToday = patients.filter((p) => {
    const today = new Date().toISOString().slice(0, 10);
    return p.lastVisit === today;
  }).length;
  const inactivePatients = patients.filter((p) => p.status === "Inactive").length;

  // Filter and search patients
  const filteredPatients = patients.filter((patient) => {
    const matchesFilter = filter === "All" || patient.status === filter;
    const matchesSearch =
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 w-full bg-gray-50 min-h-screen font-inter">
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading patients...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    // Overall page background: light gray for the whole page content area
    <div className="p-4 sm:p-6 lg:p-8 w-full bg-gray-50 min-h-screen font-inter">
      {/* Main content white card with shadow and rounded corners */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Patient Management Dashboard
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Information note about email */}
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 text-blue-700 rounded">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">
              <strong>Note:</strong> Email addresses are stored in the user accounts system. 
              Patient email information can be accessed through the user management interface.
            </span>
          </div>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Patients Card */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-md flex items-center space-x-4">
            {/* Icon for Total Patients (Medical Briefcase) - Redesigned */}
            <div className="flex-shrink-0 bg-blue-700 bg-opacity-30 rounded-full p-3 flex items-center justify-center">
              <BriefcaseMedical
                size={32}
                className="text-white"
                strokeWidth={1.8}
              />{" "}
              {/* Lucide icon */}
            </div>
            <div>
              <p className="text-xl font-bold">{totalPatients}</p>
              <p className="text-sm">Total Patients</p>
            </div>
          </div>

          {/* Active Patients Card */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-md flex items-center space-x-4">
            {/* Icon for Active Patients (Checkmark Circle) - Redesigned */}
            <div className="flex-shrink-0 bg-green-700 bg-opacity-30 rounded-full p-3 flex items-center justify-center">
              <CheckCircle size={32} className="text-white" strokeWidth={1.8} />{" "}
              {/* Lucide icon */}
            </div>
            <div>
              <p className="text-xl font-bold">{activePatients}</p>
              <p className="text-sm">Active Patients</p>
            </div>
          </div>

          {/* New Patients Today Card */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-md flex items-center space-x-4">
            {/* Icon for New Patients (User Plus) - Redesigned */}
            <div className="flex-shrink-0 bg-purple-700 bg-opacity-30 rounded-full p-3 flex items-center justify-center">
              <UserPlus size={32} className="text-white" strokeWidth={1.8} />{" "}
              {/* Lucide icon */}
            </div>
            <div>
              <p className="text-xl font-bold">{newPatientsToday}</p>
              <p className="text-sm">New Today</p>
            </div>
          </div>

          {/* Inactive Patients Card */}
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-md flex items-center space-x-4">
            {/* Icon for Inactive Patients (User Minus) - Redesigned */}
            <div className="flex-shrink-0 bg-yellow-700 bg-opacity-30 rounded-full p-3 flex items-center justify-center">
              <UserMinus size={32} className="text-white" strokeWidth={1.8} />{" "}
              {/* Lucide icon */}
            </div>
            <div>
              <p className="text-xl font-bold">{inactivePatients}</p>
              <p className="text-sm">Inactive Patients</p>
            </div>
          </div>
        </div>

        {/* Action Bar: Search, Filters, Add Button */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Search Input */}
          <div className="relative flex-grow w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search patients..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 bg-white text-gray-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              {/* Search Icon */}
              <Search
                size={20}
                className="text-gray-400"
                strokeWidth={1.8}
              />{" "}
              {/* Lucide icon */}
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center sm:justify-end space-x-2">
            {["All", "Active", "Inactive", "New"].map((item) => (
              <button
                key={item}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition duration-200
                  ${
                    filter === item
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Add New Patient Button */}
          <button 
            onClick={() => window.location.href = '/receptionist'}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-xl shadow-md hover:bg-green-600 transition duration-200 w-full sm:w-auto justify-center"
          >
            {/* Plus Icon */}
            <Plus size={20} className="mr-2" strokeWidth={2.5} />{" "}
            {/* Lucide icon */}
            Add New Patient
          </button>
        </div>

        {/* Patient List (Card Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPatients.length > 0 ? (
            filteredPatients.map((patient) => (
              <div
                key={patient.id}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={patient.avatar}
                    alt={patient.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-blue-200"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {patient.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{patient.email}</p>
                  </div>
                </div>

                <div className="text-sm text-gray-700 mb-4">
                  <p>
                    <span className="font-semibold">Phone:</span>{" "}
                    {patient.phone}
                  </p>
                  <p>
                    <span className="font-semibold">Last Visit:</span>{" "}
                    {patient.lastVisit}
                  </p>
                </div>

                {/* Status and Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 pt-4 border-t border-gray-100 space-y-2 sm:space-y-0 sm:space-x-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      patient.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : patient.status === "New"
                        ? "bg-purple-100 text-purple-800"
                        : patient.status === "Inactive"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {patient.status}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition duration-200"
                      title="View Profile"
                    >
                      {/* View Profile Icon (Eye) */}
                      <Eye size={20} /> {/* Lucide icon */}
                    </button>
                    <button
                      className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200 transition duration-200"
                      title="Schedule Appointment"
                    >
                      {/* Schedule Icon (Calendar with Plus) */}
                      <CalendarPlus size={20} /> {/* Lucide icon */}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500 text-lg">
              No patients found for the selected filter or search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientManagementPage;
