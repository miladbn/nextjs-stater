# Docker Setup Guide

This project includes comprehensive Docker configuration for development and production environments.

## 📋 Overview

The Docker setup includes:

- **Dockerfile** - Production-optimized multi-stage build
- **Dockerfile.dev** - Development Dockerfile with hot reload
- **docker-compose.yml** - Production environment with MongoDB
- **docker-compose.dev.yml** - Development environment
- **CI/CD Integration** - Automated Docker builds and deployments

## 🚀 Quick Start

### Development with Docker Compose

```bash
# Start development environment (includes MongoDB)
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f app

# Stop services
docker-compose -f docker-compose.dev.yml down

# Stop and remove volumes
docker-compose -f docker-compose.dev.yml down -v
```

Access your application at: http://localhost:3000

### Production Build

```bash
# Build production image
docker build -t nextjs-app:latest .

# Run production container
docker run -d \
  --name nextjs-app \
  -p 3000:3000 \
  -e MONGODB_URI=your_mongodb_uri \
  -e NEXTAUTH_URL=http://localhost:3000 \
  -e NEXTAUTH_SECRET=your_secret \
  nextjs-app:latest
```

### Production with Docker Compose

```bash
# Create .env.local file with your production variables
cp .env.example .env.local

# Start production stack
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

## 🐳 Docker Images

### Production Image (Dockerfile)

- **Multi-stage build** for optimized image size
- **Standalone Next.js output** for minimal dependencies
- **Non-root user** for security
- **Alpine Linux** base for smaller image size
- **Final image size**: ~150MB

### Development Image (Dockerfile.dev)

- **Full development environment**
- **Hot reload** support
- **Volume mounting** for live code changes
- **All development dependencies** included

## 📁 Docker Compose Services

### Production Stack (docker-compose.yml)

1. **app** - Next.js application
   - Port: 3000
   - Health check: `/api/health`
   - Depends on: MongoDB

2. **mongodb** - MongoDB database
   - Port: 27017
   - Persistent volume: `mongodb_data`
   - Health check enabled

3. **redis** (optional) - Redis cache
   - Port: 6379
   - Profile: `redis` (use `--profile redis` to enable)

### Development Stack (docker-compose.dev.yml)

1. **app** - Next.js development server
   - Hot reload enabled
   - Volume mounted for live changes

2. **mongodb** - MongoDB database
   - Development credentials
   - Persistent volume: `mongodb_data_dev`

## 🔧 Configuration

### Environment Variables

Create `.env.local` file:

```env
# Application
MONGODB_URI=mongodb://mongodb:27017/nextjs
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# Optional
RESEND_API_KEY=your-resend-key
UPSTASH_REDIS_REST_URL=your-redis-url
UPSTASH_REDIS_REST_TOKEN=your-redis-token

# MongoDB (for docker-compose)
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=password
MONGO_DATABASE=nextjs
```

### Docker Compose Overrides

Create `docker-compose.override.yml` for local customizations:

```yaml
version: '3.8'
services:
  app:
    environment:
      - DEBUG=true
    volumes:
      - ./custom:/app/custom
```

## 🏗️ Building Images

### Build Production Image

```bash
# Build with default tag
docker build -t nextjs-app:latest .

# Build with custom tag
docker build -t nextjs-app:v1.0.0 .

# Build with build args
docker build \
  --build-arg MONGODB_URI=mongodb://localhost:27017/test \
  -t nextjs-app:latest .
```

### Build Development Image

```bash
docker build -f Dockerfile.dev -t nextjs-app:dev .
```

## 🚢 Deployment Options

### Option 1: Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag image
docker tag nextjs-app:latest yourusername/nextjs-app:latest

# Push image
docker push yourusername/nextjs-app:latest
```

### Option 2: GitHub Container Registry

```bash
# Login to GHCR
echo $GITHUB_TOKEN | docker login ghcr.io -u USERNAME --password-stdin

# Tag image
docker tag nextjs-app:latest ghcr.io/username/nextjs-app:latest

# Push image
docker push ghcr.io/username/nextjs-app:latest
```

### Option 3: AWS ECR

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com

# Tag image
docker tag nextjs-app:latest YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/nextjs-app:latest

# Push image
docker push YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/nextjs-app:latest
```

## 🔍 Useful Docker Commands

### Container Management

```bash
# List running containers
docker ps

# List all containers
docker ps -a

# View container logs
docker logs nextjs-app
docker logs -f nextjs-app  # Follow logs

# Execute command in container
docker exec -it nextjs-app sh

# Stop container
docker stop nextjs-app

# Remove container
docker rm nextjs-app

# Remove container and volumes
docker rm -v nextjs-app
```

### Image Management

```bash
# List images
docker images

# Remove image
docker rmi nextjs-app:latest

# Remove unused images
docker image prune -a

# Inspect image
docker inspect nextjs-app:latest
```

### Docker Compose Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Restart services
docker-compose restart

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f app

# Execute command in service
docker-compose exec app sh

# Scale services
docker-compose up -d --scale app=3

# Rebuild services
docker-compose up -d --build
```

## 🧪 Testing

### Test Production Build Locally

```bash
# Build image
docker build -t nextjs-app:test .

# Run container
docker run -d \
  --name test-container \
  -p 3000:3000 \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/test \
  -e NEXTAUTH_URL=http://localhost:3000 \
  -e NEXTAUTH_SECRET=test-secret \
  nextjs-app:test

# Test health endpoint
curl http://localhost:3000/api/health

# Stop and remove
docker stop test-container && docker rm test-container
```

## 🔒 Security Best Practices

1. **Use non-root user** - Already configured in Dockerfile
2. **Scan images** - Use `docker scan nextjs-app:latest`
3. **Keep base images updated** - Regularly update Node.js version
4. **Use secrets** - Never hardcode secrets in Dockerfile
5. **Minimize attack surface** - Use Alpine Linux base
6. **Health checks** - Monitor container health

## 📊 Monitoring

### Health Checks

The production Dockerfile includes health checks:

```bash
# Check container health
docker ps  # Shows health status

# Inspect health check
docker inspect --format='{{json .State.Health}}' nextjs-app
```

### Resource Usage

```bash
# View resource usage
docker stats nextjs-app

# View container details
docker inspect nextjs-app
```

## 🐛 Troubleshooting

### Container won't start

```bash
# Check logs
docker logs nextjs-app

# Check if port is in use
lsof -i :3000

# Check container status
docker ps -a
```

### MongoDB connection issues

```bash
# Check MongoDB container
docker-compose ps mongodb

# Check MongoDB logs
docker-compose logs mongodb

# Test MongoDB connection
docker-compose exec mongodb mongosh -u admin -p password
```

### Build fails

```bash
# Clear Docker cache
docker builder prune

# Build without cache
docker build --no-cache -t nextjs-app:latest .
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Next.js Docker Deployment](https://nextjs.org/docs/deployment#docker-image)
- [Docker Security Best Practices](https://docs.docker.com/engine/security/)

## ✅ CI/CD Integration

The GitHub Actions workflows automatically:

1. **Build Docker images** on push/PR
2. **Test Docker images** before deployment
3. **Push to registries** (Docker Hub, GHCR)
4. **Deploy containers** to production servers

See `.github/workflows/` for workflow configurations.
