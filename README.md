# FILM! - Movie Theater Booking System

A full-stack web application built with NestJS (backend), React (frontend), PostgreSQL (database), and deployed via Docker.

## 🚀 Live Application

**Deployment Instructions** (see [Deployment](#-deployment-setup) section below for setup on Yandex Cloud or other server)

For local testing: http://localhost (frontend), http://localhost:8080 (pgAdmin)

## 📋 Project Setup

### Prerequisites

- Node.js 18+ (frontend) and Node.js 20+ (backend)
- Docker and Docker Compose
- PostgreSQL 15 (or use Docker)

### Local Development Setup

#### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm ci
```

**Frontend:**
```bash
cd frontend
npm ci
```

#### 2. Environment Configuration

Create `.env` file in the root directory based on `.env.example`:

```bash
# Copy the template
cp .env.example .env

# Edit with your values
nano .env  # or use your favorite editor
```

**Environment variables:**
- `DB_HOST` - PostgreSQL host (default: localhost)
- `DB_PORT` - PostgreSQL port (default: 5432)
- `DB_USERNAME` - PostgreSQL user (default: postgres)
- `DB_PASSWORD` - PostgreSQL password (default: postgres)
- `DB_NAME` - Database name (default: afisha)
- `NODE_ENV` - Environment (development/production)
- `LOGGER_TYPE` - Logger format (dev/json/tskv)
- `PORT` - Backend port (default: 3000)
- `GLOBAL_PREFIX` - API prefix (default: api/afisha)

#### 3. Database Setup

For local development with Docker:

```bash
# Start PostgreSQL container
docker run --name postgres-afisha -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:15

# Run migrations
cd backend
npm run typeorm migration:run
```

#### 4. Start Development Servers

**Backend (from backend directory):**
```bash
npm run start:dev
```

**Frontend (from frontend directory):**
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:3000/api/afisha
- Database: http://localhost:5432

## 🧪 Testing

### Run Tests

```bash
cd backend
npm test
```

### Test Coverage

```bash
npm run test:cov
```

**Available Tests:**
- Logger tests (JSON, TSKV formats)
- Controller tests (Films, Order)
- E2E tests (if configured)

## 🐳 Docker Deployment

### Local Docker Compose

Start the entire stack locally:

```bash
docker compose up -d --build
```

This will start:
- **Frontend** (nginx): http://localhost:80
- **Backend**: http://localhost:3000/api/afisha (proxied through nginx)
- **PostgreSQL**: localhost:5433
- **pgAdmin**: http://localhost:8080 (admin@admin.com / admin)

### Load Test Data

1. Open pgAdmin at http://localhost:8080
2. Login with credentials from `.env`
3. Connect to PostgreSQL database
4. Run SQL scripts in order:
   - `backend/test/prac.init.sql` - Create tables
   - `backend/test/prac.films.sql` - Load film data
   - `backend/test/prac.schedules.sql` - Load schedule data

### Stop Docker Stack

```bash
docker compose down
```

### Remove All Data (including volumes)

```bash
docker compose down -v
```

## 🌳 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── logger/          # Logger implementations (Dev, JSON, TSKV)
│   │   ├── films/           # Films module
│   │   ├── order/           # Order module
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/                # SQL test data files
│   ├── Dockerfile
│   └── jest.config.js       # Jest configuration
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf           # Nginx reverse proxy config
├── nginx/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml       # Orchestrates all services
├── .env.example             # Environment variables template
└── README.md
```

## 📝 Logger Formats

The application supports three logger formats:

### DevLogger (Console)
For development - colorized output for readability.

**Usage:**
```bash
LOGGER_TYPE=dev npm run start:dev
```

### JsonLogger
Machine-readable JSON format for log aggregation systems.

**Output Example:**
```json
{"level":"log","message":"Application started","optionalParams":[]}
```

**Usage:**
```bash
LOGGER_TYPE=json npm run start:prod
```

### TskvLogger
Tab-Separated Key-Value format for external log agents.

**Output Example:**
```
time=2024-01-15T10:30:00.000Z	level=log	message=Application started	context=NestFactory
```

**Usage:**
```bash
LOGGER_TYPE=tskv npm run start:prod
```

## 🔧 Build & Production

### Build Backend

```bash
cd backend
npm run build
npm run start:prod
```

### Build Frontend

```bash
cd frontend
npm run build
```

### Build Docker Images

```bash
# Build all services
docker compose build

# Build specific service
docker compose build backend
docker compose build frontend
```

## 📦 Deployment Setup

### Prerequisites for Remote Server
- VPS or Cloud VM (e.g., Yandex Cloud, DigitalOcean, AWS EC2)
- Domain name
- SSH access to the server
- Docker and Docker Compose installed

### Step-by-Step Remote Deployment

#### 1. Set up Virtual Machine

**Using Yandex Cloud:**
```bash
# Create a VM instance
# Recommended: Ubuntu 22.04, 2 vCPU, 4GB RAM
# Note: Get domain from domain.nomoreparties.site
```

#### 2. Connect to Server and Install Docker

```bash
# SSH into your server
ssh root@your_server_ip

# Update system
apt-get update && apt-get upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
apt-get install -y docker-compose-plugin

# Verify installation
docker --version
docker compose version
```

#### 3. Set Up Application

```bash
# Clone repository
git clone https://github.com/ElizavetaSikachova/film-react-nest.git
cd film-react-nest

# Create .env file with production values
cp .env.example .env

# Edit .env with your domain and production settings
nano .env

# Example production .env:
# DB_HOST=postgres
# DB_PORT=5432
# DB_USERNAME=postgres
# DB_PASSWORD=your_secure_password_here
# DB_NAME=afisha
# NODE_ENV=production
# LOGGER_TYPE=json
# PORT=3000
# GLOBAL_PREFIX=api/afisha
```

#### 4. Configure SSL with Let's Encrypt (Optional but Recommended)

```bash
# Install Certbot
apt-get install -y certbot python3-certbot-nginx

# Get certificate (replace your_domain.com with your actual domain)
certbot certonly --standalone -d your_domain.com

# Certificates will be in /etc/letsencrypt/live/your_domain.com/
```

#### 5. Start Application

```bash
# Build and start containers
docker compose up -d --build

# Check status
docker compose ps

# View logs
docker compose logs -f backend
```

#### 6. Load Test Data

```bash
# Option 1: Use pgAdmin (http://your_domain:8080)
# - Login with PGADMIN_EMAIL and PGADMIN_PASSWORD from .env
# - Add PostgreSQL server connection
# - Execute SQL scripts from backend/test/

# Option 2: Direct database access
docker compose exec -T postgres psql -U postgres -d afisha < backend/test/prac.init.sql
docker compose exec -T postgres psql -U postgres -d afisha < backend/test/prac.films.sql
docker compose exec -T postgres psql -U postgres -d afisha < backend/test/prac.schedules.sql
```

#### 7. Update Nginx for Custom Domain (if using custom domain)

Modify the `frontend/nginx.conf` to include your domain configuration, then rebuild:

```bash
# Edit nginx.conf
nano frontend/nginx.conf

# Add server block for your domain with SSL certificates:
# server {
#     listen 443 ssl;
#     server_name your_domain.com;
#     ssl_certificate /etc/letsencrypt/live/your_domain.com/fullchain.pem;
#     ssl_certificate_key /etc/letsencrypt/live/your_domain.com/privkey.pem;
#     ...
# }

# Rebuild frontend
docker compose build frontend
docker compose up -d frontend
```

#### 8. Access Your Application

- Frontend: `https://your_domain.com`
- API: `https://your_domain.com/api/afisha`
- pgAdmin: `https://your_domain.com:8080`

### Continuous Deployment (Optional)

Configure automatic updates on new commits:

```bash
# Create a webhook on GitHub that triggers a deployment script
# Example deployment script (deploy.sh):
#!/bin/bash
cd /app/film-react-nest
git pull origin main
docker compose up -d --build
docker compose logs backend
```

## 🚢 CI/CD Pipeline

The project uses GitHub Actions for automated Docker image builds:

**Workflow:** `.github/workflows/docker-build.yml`

**Features:**
- Builds backend and frontend images on every push to main/develop
- Publishes images to GitHub Container Registry (GHCR)
- Runs on pull requests for validation
- Uses multi-stage builds for optimized image sizes

**Images Published:**
- `ghcr.io/elizavatasikachova/film-react-nest/backend`
- `ghcr.io/elizavatasikachova/film-react-nest/frontend`

## 📚 Linting & Formatting

### Run ESLint

```bash
cd backend
npm run lint
```

### Format Code

```bash
npm run format
```

## 🐛 Troubleshooting

### Database Connection Error

Ensure PostgreSQL is running:
```bash
# Check Docker containers
docker compose ps

# Check logs
docker compose logs database
```

### Port Already in Use

Change the port in `.env`:
```
PORT=3001
```

### Docker Permission Denied

On Linux, add your user to docker group:
```bash
sudo usermod -aG docker $USER
```

## 📄 License

UNLICENSED

## 👨‍💻 Author

Elizaveta Sikachova

---

**Last Updated:** 2024

