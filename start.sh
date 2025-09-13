#!/bin/bash

# MediCore3 Docker Startup Script
# This script helps you start the entire MediCore application using Docker

set -e

echo "🏥 MediCore3 - Hospital Management System"
echo "=========================================="
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    echo "   Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Function to check if ports are available
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo "⚠️  Port $port is already in use. Please stop the service using this port or change the port in docker-compose.yml"
        return 1
    fi
    return 0
}

# Check if required ports are available
echo "🔍 Checking port availability..."
ports=(3000 4200 5432 9090)
for port in "${ports[@]}"; do
    if ! check_port $port; then
        exit 1
    fi
done

echo "✅ All required ports are available"
echo ""

# Build and start services
echo "🚀 Building and starting MediCore services..."
echo ""

# Use docker-compose or docker compose based on what's available
if command -v docker-compose &> /dev/null; then
    COMPOSE_CMD="docker-compose"
else
    COMPOSE_CMD="docker compose"
fi

# Build and start all services
$COMPOSE_CMD up --build -d

echo ""
echo "⏳ Waiting for services to start up..."
echo ""

# Wait for services to be healthy
echo "🔄 Checking service health..."

# Function to wait for service
wait_for_service() {
    local service=$1
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if $COMPOSE_CMD ps $service | grep -q "healthy\|Up"; then
            echo "✅ $service is ready"
            return 0
        fi
        echo "⏳ Waiting for $service... (attempt $attempt/$max_attempts)"
        sleep 5
        ((attempt++))
    done
    
    echo "❌ $service failed to start properly"
    return 1
}

# Wait for services in order
wait_for_service "postgres"
wait_for_service "backend"
wait_for_service "auth-frontend"
wait_for_service "dashboard-frontend"

echo ""
echo "🎉 MediCore3 is now running!"
echo ""
echo "📱 Access Points:"
echo "   🔐 Authentication Portal: http://localhost:3000"
echo "   🏥 Main Dashboard:        http://localhost:4200"
echo "   🔧 Backend API:           http://localhost:9090"
echo "   🗄️  Database:              localhost:5432"
echo ""
echo "👤 Test Credentials:"
echo "   Admin:        admin@hospital.com / admin123"
echo "   Doctor:       sophia.chen@example.com / doctor123"
echo "   Patient:      sokha.chann95@gmail.com / patient123"
echo "   Receptionist: receptionist@hospital.com / reception123"
echo ""
echo "🛠️  Management Commands:"
echo "   View logs:    $COMPOSE_CMD logs -f"
echo "   Stop all:     $COMPOSE_CMD down"
echo "   Restart:      $COMPOSE_CMD restart"
echo "   Status:       $COMPOSE_CMD ps"
echo ""
echo "📚 For more information, see DOCKER_SETUP.md"
