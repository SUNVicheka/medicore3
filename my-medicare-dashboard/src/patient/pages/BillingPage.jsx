import React, { useState, useEffect } from "react";
import { useAuth } from '../../contexts/AuthContext';
import BillingHistoryTable from "../components/BillingHistoryTable.jsx";

const BillingPage = () => {
  const { user } = useAuth();
  const [billingHistory, setBillingHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Generate sample billing data for the logged-in patient
  useEffect(() => {
    const generatePatientBilling = () => {
      if (!user) return;

      // Generate realistic billing data based on patient data
      const patientBilling = [
        {
          id: 1,
          name: `${user.firstName} ${user.lastName}`,
          type: "General Consultation",
          amount: 150.0,
          sendDate: "2024-01-15",
          dueDate: "2024-01-22",
          recipient: "Dr. Sophia Chen",
          status: "Paid",
        },
        {
          id: 2,
          name: `${user.firstName} ${user.lastName}`,
          type: "Blood Test",
          amount: 75.5,
          sendDate: "2024-01-14",
          dueDate: "2024-01-21",
          recipient: "Lab Corp",
          status: "Pending",
        },
        {
          id: 3,
          name: `${user.firstName} ${user.lastName}`,
          type: "Prescription",
          amount: 45.0,
          sendDate: "2024-01-13",
          dueDate: "2024-01-20",
          recipient: "Pharmacy",
          status: "Paid",
        },
        {
          id: 4,
          name: `${user.firstName} ${user.lastName}`,
          type: "Follow-up Consultation",
          amount: 120.0,
          sendDate: "2024-01-12",
          dueDate: "2024-01-19",
          recipient: "Dr. Dara Sok",
          status: "Paid",
        }
      ];

      setBillingHistory(patientBilling);
      setLoading(false);
    };

    generatePatientBilling();
  }, [user]);

  if (loading) {
    return (
      <div className="p-8 w-full">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading billing information...</span>
        </div>
      </div>
    );
  }

  // Calculate statistics
  const totalAmount = billingHistory.reduce((sum, bill) => sum + parseFloat(bill.amount), 0);
  const totalInvoices = billingHistory.length;
  const paidInvoices = billingHistory.filter(bill => bill.status === 'Paid').length;
  const pendingInvoices = billingHistory.filter(bill => bill.status === 'Pending').length;

  return (
    <div className="p-8 w-full">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        My Billing
      </h1>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900">${totalAmount.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Invoices
              </p>
              <p className="text-2xl font-bold text-gray-900">{totalInvoices}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Paid</p>
              <p className="text-2xl font-bold text-gray-900">{paidInvoices}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <svg
                className="w-6 h-6 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{pendingInvoices}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Billing History Table */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          My Billing History
        </h2>
        <BillingHistoryTable billingHistory={billingHistory} />
      </div>

      {/* Note about future implementation */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg
              className="h-5 w-5 text-blue-400"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Future Enhancement
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                This page will be connected to the backend billing system once
                the API endpoints are available. Currently showing sample data
                for demonstration purposes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
