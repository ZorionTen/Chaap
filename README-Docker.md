# Docker Development Setup

This project includes a complete Docker development environment for the Chaap application.

## Prerequisites

- Docker and Docker Compose installed in WSL
- Git

## Quick Start

1. Clone the repository and navigate to the project root
2. Copy and configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your actual MongoDB credentials
   ```
3. Start the development environment:
   ```bash
   docker-compose up -d
   ```

## Services

### Backend (Node.js API)
- **URL**: http://localhost:3000
- **Health Check**: http://localhost:3000
- **Hot Reload**: Enabled with nodemon
- **Logs**: `docker-compose logs -f backend`

### Frontend (Expo React Native)
- **Expo Dev Server**: http://localhost:19000
- **Metro Bundler**: http://localhost:8081
- **Expo Go QR Code**: Available in the frontend logs
- **Hot Reload**: Enabled
- **Logs**: `docker-compose logs -f frontend`

## Development Commands

### Start Environment
```bash
docker-compose up -d
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Stop Environment
```bash
docker-compose down
```

### Rebuild Services
```bash
# Rebuild specific service
docker-compose up -d --build backend

# Rebuild all services
docker-compose up -d --build
```

### Access Containers
```bash
# Backend container
docker-compose exec backend sh

# Frontend container
docker-compose exec frontend bash
```

## Environment Variables

The `.env` file contains configuration for both services:

- **MongoDB**: External MongoDB Atlas connection
- **JWT**: Authentication secrets
- **Ports**: Service port mappings
- **Expo**: Development server configuration

## Project Structure

```
├── backend/
│   ├── Dockerfile              # Backend container definition
│   ├── .dockerignore          # Files to exclude from backend build
│   └── src/                   # Backend source code
├── fronetned/
│   ├── Dockerfile              # Frontend container definition
│   ├── .dockerignore          # Files to exclude from frontend build
│   └── app/                   # Frontend source code
├── docker-compose.yml         # Service orchestration
├── .env                       # Environment variables
└── .dockerignore             # Global Docker ignore file
```

## Troubleshooting

### Backend Issues
- Check MongoDB connection in `.env` file
- Verify port 3000 is not in use
- Check backend logs: `docker-compose logs backend`

### Frontend Issues
- Android SDK installation may take time on first build
- Check frontend logs: `docker-compose logs frontend`
- Ensure ports 8081, 19000-19002 are available

### Common Commands
```bash
# Check container status
docker-compose ps

# Restart specific service
docker-compose restart backend

# Clean up containers and volumes
docker-compose down -v
```

## Development Workflow

1. Make code changes in your local editor
2. Changes are automatically synced to containers via volumes
3. Hot reload updates the running applications
4. Access services via localhost ports as defined above

## Notes

- MongoDB remains external (MongoDB Atlas)
- Android SDK is installed in the frontend container
- All dependencies are managed within containers
- No need to install Node.js or Android SDK locally
