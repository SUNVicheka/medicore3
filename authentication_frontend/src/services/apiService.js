// API Service for MediCore Backend Communication
const API_BASE_URL = 'http://localhost:9090';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add authorization header if token exists
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Authentication endpoints
  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async registerPatient(patientData) {
    return this.request('/auth/patient-register', {
      method: 'POST',
      body: JSON.stringify(patientData),
    });
  }

  async registerDoctor(doctorData) {
    return this.request('/auth/doctor-register', {
      method: 'POST',
      body: JSON.stringify(doctorData),
    });
  }

  async refreshToken(token, refreshToken) {
    return this.request('/auth/refresh-token', {
      method: 'POST',
      body: JSON.stringify({ token, refreshToken }),
    });
  }

  async changePassword(currentPassword, newPassword, confirmationPassword) {
    return this.request('/api/update-password', {
      method: 'PUT',
      body: JSON.stringify({
        currentPassword,
        newPassword,
        confirmationPassword,
      }),
    });
  }

  // Patient endpoints
  async getPatientById(patientId) {
    return this.request(`/api/patient/${patientId}`);
  }

  async updatePatient(patientId, patientData) {
    return this.request(`/api/patient/${patientId}`, {
      method: 'PUT',
      body: JSON.stringify(patientData),
    });
  }

  async searchPatients(params = {}) {
    const queryParams = new URLSearchParams(params);
    return this.request(`/api/patient?${queryParams}`);
  }

  // Doctor endpoints
  async getDoctorById(doctorId) {
    return this.request(`/api/doctor/${doctorId}`);
  }

  async updateDoctor(doctorId, doctorData) {
    return this.request(`/api/doctor/${doctorId}`, {
      method: 'PUT',
      body: JSON.stringify(doctorData),
    });
  }

  async searchDoctors(params = {}) {
    const queryParams = new URLSearchParams(params);
    return this.request(`/api/doctor?${queryParams}`);
  }

  // Appointment endpoints
  async createAppointment(appointmentData) {
    return this.request('/api/appointment', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
  }

  async updateAppointment(appointmentId, appointmentData) {
    return this.request(`/api/appointment/${appointmentId}`, {
      method: 'PUT',
      body: JSON.stringify(appointmentData),
    });
  }

  async deleteAppointment(appointmentId) {
    return this.request(`/api/delete-appointment/id=${appointmentId}`, {
      method: 'DELETE',
    });
  }

  async getAppointments(params = {}) {
    const queryParams = new URLSearchParams(params);
    return this.request(`/api/appointment?${queryParams}`);
  }

  async listAppointments() {
    return this.request('/api/list-appointment');
  }

  // Utility methods
  isAuthenticated() {
    return !!localStorage.getItem('authToken');
  }

  getAuthToken() {
    return localStorage.getItem('authToken');
  }

  getRefreshToken() {
    return localStorage.getItem('refreshToken');
  }

  getUserInfo() {
    return {
      userId: localStorage.getItem('userId'),
      firstName: localStorage.getItem('firstName'),
      lastName: localStorage.getItem('lastName'),
      role: localStorage.getItem('role'),
      gender: localStorage.getItem('gender'),
    };
  }

  setAuthData(loginResponse) {
    localStorage.setItem('authToken', loginResponse.token);
    localStorage.setItem('refreshToken', loginResponse.refreshToken);
    localStorage.setItem('userId', loginResponse.userId);
    localStorage.setItem('firstName', loginResponse.firstName);
    localStorage.setItem('lastName', loginResponse.lastName);
    localStorage.setItem('role', loginResponse.role);
    localStorage.setItem('gender', loginResponse.gender);
  }

  clearAuthData() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('firstName');
    localStorage.removeItem('lastName');
    localStorage.removeItem('role');
    localStorage.removeItem('gender');
  }

  logout() {
    this.clearAuthData();
    // Redirect to login page
    window.location.href = '/login';
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
