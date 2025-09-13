@echo off
REM MediCore3 Docker Startup Script for Windows
REM This script helps you start the entire MediCore application using Docker

echo 🏥 MediCore3 - Hospital Management System
echo ==========================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    echo    Visit: https://docs.docker.com/desktop/windows/install/
    pause
    exit /b 1
)

REM Check if Docker Compose is available
docker compose version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not available. Please ensure Docker Desktop is properly installed.
    pause
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed
echo.

REM Build and start services
echo 🚀 Building and starting MediCore services...
echo.

REM Build and start all services
docker compose up --build -d

echo.
echo ⏳ Waiting for services to start up...
echo.

REM Wait a bit for services to start
timeout /t 30 /nobreak >nul

echo 🎉 MediCore3 is now running!
echo.
echo 📱 Access Points:
echo    🔐 Authentication Portal: http://localhost:3000
echo    🏥 Main Dashboard:        http://localhost:4200
echo    🔧 Backend API:           http://localhost:9090
echo    🗄️  Database:              localhost:5432
echo.
echo 👤 Test Credentials:
echo    Admin:        admin@hospital.com / admin123
echo    Doctor:       sophia.chen@example.com / doctor123
echo    Patient:      sokha.chann95@gmail.com / patient123
echo    Receptionist: receptionist@hospital.com / reception123
echo.
echo 🛠️  Management Commands:
echo    View logs:    docker compose logs -f
echo    Stop all:     docker compose down
echo    Restart:      docker compose restart
echo    Status:       docker compose ps
echo.
echo 📚 For more information, see DOCKER_SETUP.md
echo.
pause
