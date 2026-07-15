# Deployment Guide

Follow these steps to run the complete microservices architecture on your local machine using Docker.

## Prerequisites
1. Docker Desktop installed and running.
*(Note: You do NOT need Java, Maven, or Node.js installed locally. The Dockerfiles have been upgraded to "Multi-stage Builds", meaning they will download Maven/Node internally and compile the code for you!)*

## Step 1: Build and Run Docker Containers
Open a terminal in the root project folder (where `docker-compose.yml` is located) and run:

```bash
docker-compose up --build -d
```
- `--build`: Forces Docker to build the images, which will compile the Spring Boot JARs and the React App automatically.
- `-d`: Runs the containers in detached (background) mode.

*(Note: The first time you run this, it will take a few minutes as Docker downloads the Maven/Node images and compiles your code.)*

## Step 2: Verify the Services
1. **Eureka Dashboard**: Open `http://localhost:8761`. You should see `USER-SERVICE`, `TASK-SERVICE`, and `API-GATEWAY` registered.
2. **React Frontend**: Open `http://localhost:3000`. The UI should load.

## Step 3: Stop the Application
To stop all containers and networks, run:
```bash
docker-compose down
```
