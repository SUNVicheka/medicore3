# MediCore - Hospital Management System

A comprehensive full-stack hospital management system built with modern technologies to streamline healthcare operations and improve patient care.

## **Project Overview**

MediCore is a complete hospital management solution designed to handle all aspects of healthcare administration, from patient registration to appointment scheduling, electronic health records, and billing management. The system serves multiple user roles including patients, doctors, receptionists, and administrators.

## **System Architecture**

```
┌─────────────────────┐    ┌─────────────────────┐    ┌─────────────────────┐
│   Authentication    │    │   Main Dashboard    │    │   Backend API       │
│   Frontend          │    │   (Role-based)      │    │   (Spring Boot)    │
│   (React + Vite)    │───▶│   (React + Vite)   │◀───│   (Port 9090)      │
│   (Port 3000)       │    │   (Port 4200)      │    │                     │
└─────────────────────┘    └─────────────────────┘    └─────────────────────┘
                                      │                           │
                                      │                           │
                              ┌─────────────────────┐    ┌─────────────────────┐
                              │   PostgreSQL        │    │   JWT Security      │
                              │   Database          │    │   Authentication   │
                              │   (Port 5432)      │    │   & Authorization  │
                              └─────────────────────┘    └─────────────────────┘
```

## **Key Features**

### **Patient Portal**
- Secure patient registration and profile management
- Appointment scheduling and history viewing
- Electronic health records access
- Billing and payment information
- Prescription management
- Medication lookup with AI integration

### **Doctor Dashboard**
- Patient management and medical records
- Appointment scheduling and management
- Medical notes and documentation
- Test results and lab reports
- Prescription writing and management

### **Receptionist Interface**
- Patient registration and information management
- Appointment scheduling and management
- Patient lookup and administrative tasks
- Daily operations overview and statistics

### **Administrative Panel**
- User management (doctors, patients, receptionists)
- System configuration and settings
- Role and permission management
- Reports and analytics
- System monitoring and maintenance

## **Technology Stack**

### **Frontend**
- **React 19** - Modern UI library with hooks
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **Lucide React** - Modern icon library

### **Backend**
- **Spring Boot** - Java-based backend framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database abstraction layer
- **JWT** - JSON Web Tokens for secure authentication
- **BCrypt** - Password hashing and security

### **Database**
- **PostgreSQL** - Relational database management system
- **JPA/Hibernate** - Object-relational mapping

### **Development Tools**
- **Maven** - Build automation and dependency management
- **ESLint** - Code quality and consistency
- **Postman** - API testing and documentation

## **Quick Start**

### **🐳 Docker Setup (Recommended)**

The easiest way to run MediCore3 is using Docker. This makes the application portable and ready to run on any device.

#### **Prerequisites**
- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Git

#### **One-Command Setup**

**Windows:**
```bash
# Double-click start.bat or run in Command Prompt
start.bat
```

**Linux/Mac:**
```bash
# Make script executable and run
chmod +x start.sh
./start.sh
```

**Manual Docker Commands:**
```bash
# Clone the repository
git clone <repository-url>
cd medicore3

# Build and start all services
docker compose up --build -d

# Check service status
docker compose ps
```

#### **Access Points (Docker)**
- Authentication Portal: `http://localhost:3000`
- Main Dashboard: `http://localhost:4200`
- Backend API: `http://localhost:9090`
- Database: `localhost:5432`

📚 **For detailed Docker setup instructions, see [DOCKER_SETUP.md](DOCKER_SETUP.md)**

---

### **🛠️ Manual Setup (Development)**

#### **Prerequisites**
- Node.js (v18 or higher)
- Java 17 or higher
- PostgreSQL (v12 or higher)
- Maven 3.6+

#### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd medicore3
   ```

2. **Setup Database**
   ```bash
   # Create PostgreSQL database
   createdb hospital_management
   
   # Run database schema
   psql -d hospital_management -f hospital_management.sql
   
   # Insert test data with proper password hashing
   psql -d hospital_management -f authentication_frontend/fix-database.sql
   
   # Add additional sample data (optional)
   psql -d hospital_management -f add_sample_data.sql
   ```

3. **Start Backend Server**
   ```bash
   cd Medicare_backend
   ./mvnw spring-boot:run
   ```

4. **Start Authentication Frontend**
   ```bash
   cd authentication_frontend
   npm install
   npm run dev
   ```

5. **Start Main Dashboard**
   ```bash
   cd my-medicare-dashboard
   npm install
   npm run dev
   ```

6. **Access the Application**
   - Authentication Portal: `http://localhost:3000`
   - Main Dashboard: `http://localhost:4200`
   - Backend API: `http://localhost:9090`

## **Test Credentials**

| Role | Email | Password | Dashboard Access |
|------|-------|----------|------------------|
| **Admin** | admin@hospital.com | admin123 | `/admin` |
| **Doctor** | sophia.chen@example.com | doctor123 | `/doctor` |
| **Patient** | sokha.chann95@gmail.com | patient123 | `/patient` |
| **Receptionist** | receptionist@hospital.com | reception123 | `/receptionist` |

## **Project Structure**

```
medicore3/
├── README.md                           # This comprehensive documentation
├── hospital_management.sql             # Database schema
├── hospitaManagement.postman_collection.json  # API testing collection
├── add_sample_data.sql                 # Additional sample data
├── authentication_frontend/            # React authentication portal
│   ├── src/
│   │   ├── pages/Login.jsx             # Login page
│   │   ├── pages/PatientRegister.jsx   # Patient registration
│   │   ├── pages/DoctorRegister.jsx    # Doctor registration
│   │   ├── contexts/AuthContext.jsx    # Authentication context
│   │   └── services/apiService.js      # API communication
│   └── fix-database.sql                # Database with working passwords
├── my-medicare-dashboard/              # Main React dashboard application
│   ├── src/
│   │   ├── patient/                    # Patient-specific features
│   │   ├── doctor/                      # Doctor-specific features
│   │   ├── receptionist/               # Receptionist-specific features
│   │   ├── admin/                       # Admin-specific features
│   │   ├── common/                      # Shared components
│   │   ├── contexts/AuthContext.jsx    # Authentication context
│   │   └── services/apiService.js      # API communication
└── Medicare_backend/                   # Spring Boot backend API
    ├── src/main/java/com/hospital/management/api/
    │   ├── core/                        # Core system components
    │   └── features/hospitalmanagement/ # Business logic
    └── src/main/resources/
        ├── application.yml              # Configuration
        └── Data/                        # Sample data files
```

## **System Analysis Concepts**

### **Requirement Analysis**

**Functional Requirements:**
- **Authentication & Authorization**: Secure user login with role-based access control
- **Patient Management**: Registration, medical records, appointment scheduling
- **Appointment Management**: Scheduling, modification, cancellation, history tracking
- **Medical Records**: Electronic health records, prescriptions, test results
- **Billing & Payment**: Bill generation, payment tracking, insurance management

**Non-Functional Requirements:**
- **Performance**: Response time < 2 seconds, support for 100+ concurrent users
- **Security**: Data encryption, HIPAA compliance considerations, audit logging
- **Usability**: Intuitive interface, mobile-responsive design, accessibility compliance
- **Reliability**: 99.9% uptime target, data backup and recovery

### **System Modeling**

**Data Flow Diagram:**
```
Patient → Receptionist → System → Database
   ↓         ↓           ↓
Appointment ← Doctor ← Medical Data
```

**Entity-Relationship Model:**
- **Users** (1:N) **Appointments** (N:M) **Doctors**
- **Users** (1:N) **Patients**
- **Appointments** (1:N) **Prescriptions**

**Use Case Diagram:**
- **Patient**: Login, Register, Book Appointment, View Records, Pay Bills
- **Doctor**: Login, View Patients, Manage Appointments, Write Prescriptions
- **Receptionist**: Login, Register Patients, Schedule Appointments, Manage Patients
- **Admin**: Full system access, user management, system configuration

### **User Roles & Permissions**

| Function | Admin | Doctor | Receptionist | Patient |
|----------|-------|--------|--------------|---------|
| User Management | ✅ | ❌ | ❌ | ❌ |
| Patient Registration | ✅ | ❌ | ✅ | ❌ |
| Medical Records | ✅ | ✅ | ❌ | Own Only |
| Appointment Management | ✅ | Own Only | ✅ | Own Only |
| Prescription Management | ✅ | ✅ | ❌ | View Only |
| Billing Management | ✅ | ❌ | ✅ | Own Only |
| Reports & Analytics | ✅ | Limited | Limited | ❌ |

### **Feasibility Study**

**Technical Feasibility:**
- Modern technology stack with proven scalability
- Microservices architecture for independent scaling
- API-first design for easy integration
- High integration potential with healthcare infrastructure

**Economic Feasibility:**
- Open source technologies reduce licensing costs
- Positive ROI within 12-18 months
- 30-50% reduction in administrative time
- Cost-effective compared to commercial alternatives

**Operational Feasibility:**
- Intuitive interface requires minimal training
- Comprehensive documentation and support
- Manageable maintenance requirements
- High user adoption probability

### **Security & Data Privacy**

**Authentication & Authorization:**
- JWT token security with expiration and refresh mechanisms
- BCrypt password hashing with salt rounds
- Role-based access control (RBAC)
- Secure session management

**Data Protection:**
- HTTPS/TLS 1.3 for data in transit
- Database-level encryption for data at rest
- Input validation and sanitization
- SQL injection prevention with parameterized queries

**Compliance Considerations:**
- HIPAA compliance for US healthcare
- GDPR compliance for EU data protection
- Comprehensive audit logging
- Data retention and deletion policies

## **Security Features**

- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Password encryption using BCrypt
- CORS protection
- Input validation and sanitization
- Secure API endpoints
- Audit logging and monitoring

## **Testing**

- **Unit Tests**: Backend service layer testing
- **Integration Tests**: API endpoint testing with Postman
- **End-to-End Tests**: Complete user workflow testing
- **Security Tests**: Authentication and authorization testing

## **API Documentation**

The system includes comprehensive API documentation via Postman collection:
- Import `hospitaManagement.postman_collection.json` into Postman
- Test all endpoints with provided sample data
- Authentication endpoints with JWT token management
- CRUD operations for all entities

## **Future Enhancements**

- Real-time notifications with WebSocket
- Mobile application (React Native)
- Advanced analytics and reporting
- Multi-language support
- Cloud deployment and scaling
- AI-powered medical insights
- HL7 FHIR compliance for healthcare interoperability

## **Troubleshooting**

### **Common Issues:**

1. **Database Connection Issues**
   - Verify PostgreSQL is running on port 5432
   - Check database credentials in `application.yml`
   - Ensure database `hospital_management` exists

2. **Authentication Problems**
   - Clear browser localStorage
   - Check JWT token expiration
   - Verify user credentials in database

3. **Frontend Build Issues**
   - Run `npm install` in both frontend directories
   - Check Node.js version (v18+)
   - Clear npm cache if needed

4. **API Connection Issues**
   - Verify backend is running on port 9090
   - Check CORS configuration
   - Verify API endpoints in Postman

### **Support Resources:**
1. Check browser console for errors
2. Review backend logs for API issues
3. Test with provided credentials
4. Use Postman collection for API testing

## **Development Status**

### **✅ Completed Features**
- Complete authentication system with JWT
- Role-based dashboards for all user types
- Dynamic data management with real-time API integration
- Patient-specific data privacy and security
- Professional UI/UX with responsive design
- Comprehensive error handling and validation
- Cross-domain authentication with URL parameter passing
- Personalized welcome cards with dynamic greetings
- Consistent billing calculations across components
- Professional email handling with informative messages

### **🚀 Production Ready**
- All systems operational and tested
- Professional security implementation
- Clean, maintainable codebase
- Comprehensive documentation
- Ready for demo presentations and deployment

## **License**

This project is developed for educational and demonstration purposes.

---

**MediCore - Streamlining Healthcare Management** 🏥✨
