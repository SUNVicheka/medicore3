# 🐳 MediCore3 Docker Setup Guide

This guide will help you run the MediCore3 Hospital Management System using Docker, making it portable and ready to run on any device.

## 📋 Prerequisites

### Required Software
- **Docker Desktop** (Windows/Mac) or **Docker Engine** (Linux)
- **Docker Compose** (included with Docker Desktop)
- **Git** (to clone the repository)

### System Requirements
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: At least 2GB free space
- **CPU**: 2+ cores recommended

## 🚀 Quick Start

### Option 1: Automated Script (Recommended)

**For Windows:**
```bash
# Double-click start.bat or run in Command Prompt
start.bat
```

**For Linux/Mac:**
```bash
# Make script executable and run
chmod +x start.sh
./start.sh
```

### Option 2: Manual Docker Commands

```bash
# Clone the repository (if not already done)
git clone <repository-url>
cd medicore3

# Build and start all services
docker compose up --build -d

# Check service status
docker compose ps

# View logs
docker compose logs -f
```

## 🏗️ Architecture Overview

The Docker setup includes 4 main services:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   PostgreSQL    │    │   Spring Boot   │    │   React Apps    │
│   Database      │◄───│   Backend API   │◄───│   Frontend      │
│   Port: 5432    │    │   Port: 9090    │    │   Ports: 3000, 4200 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📱 Access Points

Once all services are running, you can access:

| Service | URL | Description |
|---------|-----|-------------|
| **Authentication Portal** | http://localhost:3000 | Login and registration |
| **Main Dashboard** | http://localhost:4200 | Role-based dashboards |
| **Backend API** | http://localhost:9090 | REST API endpoints |
| **Database** | localhost:5432 | PostgreSQL database |

## 👤 Test Credentials

| Role | Email | Password | Dashboard Access |
|------|-------|----------|------------------|
| **Admin** | admin@hospital.com | admin123 | `/admin` |
| **Doctor** | sophia.chen@example.com | doctor123 | `/doctor` |
| **Patient** | sokha.chann95@gmail.com | patient123 | `/patient` |
| **Receptionist** | receptionist@hospital.com | reception123 | `/receptionist` |

## 🛠️ Management Commands

### Basic Operations
```bash
# Start all services
docker compose up -d

# Stop all services
docker compose down

# Restart all services
docker compose restart

# View service status
docker compose ps

# View logs (all services)
docker compose logs -f

# View logs for specific service
docker compose logs -f backend
docker compose logs -f postgres
docker compose logs -f auth-frontend
docker compose logs -f dashboard-frontend
```

### Development Commands
```bash
# Rebuild specific service
docker compose up --build -d backend

# Execute commands in running containers
docker compose exec backend bash
docker compose exec postgres psql -U medicore_user -d hospital_management

# View container resource usage
docker stats

# Clean up unused resources
docker system prune -f
```

## 🔧 Configuration

### Environment Variables

The application uses the following environment variables (configured in `docker-compose.yml`):

```yaml
# Database Configuration
POSTGRES_DB: hospital_management
POSTGRES_USER: medicore_user
POSTGRES_PASSWORD: medicore_password

# Backend Configuration
SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/hospital_management
SPRING_DATASOURCE_USERNAME: medicore_user
SPRING_DATASOURCE_PASSWORD: medicore_password
SPRING_PROFILES_ACTIVE: docker
SERVER_PORT: 9090
```

### Port Configuration

To change ports, modify the `ports` section in `docker-compose.yml`:

```yaml
services:
  backend:
    ports:
      - "9090:9090"  # Change first number to your desired port
```

## 🗄️ Database Management

### Accessing the Database

```bash
# Connect to PostgreSQL container
docker compose exec postgres psql -U medicore_user -d hospital_management

# Backup database
docker compose exec postgres pg_dump -U medicore_user hospital_management > backup.sql

# Restore database
docker compose exec -T postgres psql -U medicore_user hospital_management < backup.sql
```

### Database Initialization

The database is automatically initialized with:
1. **Schema**: `hospital_management.sql`
2. **Base Data**: `authentication_frontend/fix-database.sql`
3. **Sample Data**: `add_sample_data.sql`

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
```bash
# Check what's using the port
netstat -tulpn | grep :3000  # Linux
lsof -i :3000                # Mac
netstat -ano | findstr :3000 # Windows

# Stop conflicting services or change ports in docker-compose.yml
```

#### 2. Services Not Starting
```bash
# Check service logs
docker compose logs backend
docker compose logs postgres

# Check service status
docker compose ps

# Restart specific service
docker compose restart backend
```

#### 3. Database Connection Issues
```bash
# Check if PostgreSQL is ready
docker compose exec postgres pg_isready -U medicore_user

# Check database logs
docker compose logs postgres

# Reset database (WARNING: This will delete all data)
docker compose down -v
docker compose up -d
```

#### 4. Frontend Build Issues
```bash
# Clear Docker cache and rebuild
docker compose down
docker system prune -f
docker compose up --build -d
```

### Health Checks

All services include health checks. Check status with:

```bash
# View health status
docker compose ps

# Manual health check
curl http://localhost:9090/actuator/health  # Backend
curl http://localhost:3000/health           # Auth Frontend
curl http://localhost:4200/health           # Dashboard Frontend
```

## 📦 Production Deployment

### Security Considerations

1. **Change Default Passwords**: Update database credentials in `docker-compose.yml`
2. **Use Environment Files**: Create `.env` file for sensitive data
3. **Enable HTTPS**: Configure reverse proxy (nginx/traefik)
4. **Regular Backups**: Implement automated database backups
5. **Resource Limits**: Add resource constraints to prevent resource exhaustion

### Example Production Configuration

```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  postgres:
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}  # Use environment variable
    deploy:
      resources:
        limits:
          memory: 1G
          cpus: '0.5'
  
  backend:
    environment:
      SPRING_PROFILES_ACTIVE: production
    deploy:
      resources:
        limits:
          memory: 2G
          cpus: '1.0'
```

## 🔄 Updates and Maintenance

### Updating the Application

```bash
# Pull latest changes
git pull origin main

# Rebuild and restart services
docker compose down
docker compose up --build -d
```

### Backup and Restore

```bash
# Create backup
docker compose exec postgres pg_dump -U medicore_user hospital_management > medicore_backup_$(date +%Y%m%d_%H%M%S).sql

# Restore from backup
docker compose exec -T postgres psql -U medicore_user hospital_management < medicore_backup_20240101_120000.sql
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://reactjs.org/docs/)

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review service logs: `docker compose logs -f`
3. Verify all prerequisites are installed
4. Check system resources (RAM, disk space)
5. Ensure ports are not in use by other applications

---

**MediCore3 Docker Setup** - Making healthcare management portable and accessible! 🏥✨
