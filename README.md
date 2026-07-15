# Container-Based Task Management Microservices System

[![Architecture](https://img.shields.io/badge/Architecture-Microservices-blue.svg)](https://microservices.io/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-green.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.x-cyan.svg)](https://reactjs.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-blue.svg)](https://www.docker.com/)
[![Database](https://img.shields.io/badge/Database-MySQL%208.0-orange.svg)](https://www.mysql.com/)

A modern, enterprise-grade distributed Task Management application built using a **Microservices Architecture**. The system is fully containerized, featuring independent Spring Boot services, a centralized Eureka Service Registry, an API Gateway, a React Single Page Application (SPA), and isolated databases for service autonomy.

This project demonstrates core cloud-native application patterns, including service discovery, routing, containerized multi-stage builds, role-based user flows, and isolated data management.

---

## 🏗️ System Architecture

The application is structured into decoupled services, each running in its own Docker container and communicating within a private bridge network.

```mermaid
flowchart TD
    Client["React UI (Port 3000)"]
    Gateway["API Gateway (Port 8080)"]
    Eureka["Eureka Discovery Server (Port 8761)"]
    
    subgraph Microservices
        UserService["User Service (Port 8081)"]
        TaskService["Task Service (Port 8082)"]
    end
    
    subgraph Databases
        UserDB[(MySQL user_db)]
        TaskDB[(MySQL task_db)]
    end
    
    Client -->|API Requests| Gateway
    Gateway <-->|Service Lookup| Eureka
    UserService <-->|Registry| Eureka
    TaskService <-->|Registry| Eureka
    
    Gateway -->|Route: /api/users/**| UserService
    Gateway -->|Route: /api/tasks/**| TaskService
    
    UserService -->|Data Persistence| UserDB
    TaskService -->|Data Persistence| TaskDB
```

### Architectural Highlights

1. **API Gateway**: Acting as the single point of entry, the Spring Cloud API Gateway routes incoming requests from the React frontend to the appropriate microservice based on path patterns. It abstracts internal routing details and coordinates cross-origin resource sharing (CORS) rules.
2. **Eureka Discovery Server**: Implements dynamic Service Discovery. Microservices register their location (IP address and port) dynamically upon startup. The API Gateway queries Eureka to locate backend services, eliminating hardcoded service URLs.
3. **Database-Per-Service Pattern**: In alignment with modern microservice design principles, the `User Service` and `Task Service` use entirely isolated MySQL databases (`user_db` and `task_db`). This prevents service coupling at the data tier and ensures fault isolation.

---

## ✨ Features

- **Role-Based Access Control (RBAC)**:
  - **Admin**: Create user accounts, assign tasks to specific employees, monitor the status of all system tasks, and view global logs.
  - **Employee**: Secure authentication dashboard, view personal assigned tasks, and transition task states (*Pending* ➡️ *In Progress* ➡️ *Completed*).
- **Service Resilience**: Services dynamically scale and auto-register via Netflix Eureka.
- **Unified Global Exception Handling**: Out-of-the-box centralized custom exception responses using Spring `@RestControllerAdvice` mapping resource exceptions directly into consistent API responses.
- **Nginx Hosted Client**: Production-ready React build hosted using an Nginx server, optimized for serving static assets.
- **Docker Multi-Stage Compilation**: Development/deployment dependencies are isolated inside containers using multi-stage builds; local installations of JDK, Maven, or Node.js are not required.

---

## 🛠️ Tech Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React (v18.x), React Router DOM (v6.x), Axios, CSS3, Nginx | User Interface, routing, client-side API consumption, and HTTP request handling. |
| **Backend** | Spring Boot (3.x), Spring Cloud Gateway, Netflix Eureka Server | Application services, gateway filtering/routing, and central service directory. |
| **Database** | MySQL (v8.0), Spring Data JPA, Hibernate | Relational databases, object-relational mapping, and schemas. |
| **DevOps** | Docker, Docker Compose, Multi-Stage Dockerfiles | Containerization, local composition, and automated build flows. |

---

## 📁 Project Structure

```text
task-management-microservices/
├── api-gateway/            # Spring Cloud Gateway routing application
│   ├── src/
│   ├── Dockerfile          # Multi-stage Maven build configuration
│   └── pom.xml
├── eureka-server/          # Netflix Eureka service registration server
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
├── user-service/           # Handles user registrations, roles, profiles, and auth
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
├── task-service/           # Handles creation, updates, and assignments of tasks
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
├── frontend/               # React client SPA
│   ├── src/
│   ├── public/
│   ├── Dockerfile          # Multi-stage React compile and Nginx deploy
│   └── package.json
├── docs/                   # UML designs, reports, guides, and deployment info
├── init-scripts/           # Database initialization scripts for MySQL container
├── docker-compose.yml      # Root composition defining services and networks
└── README.md
```

---

## 🚀 Quick Start & Deployment Guide

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- *Note: Since the project uses multi-stage Docker builds, you do not need Maven, Node, or Java installed on your host machine.*

### Step 1: Clone the Repository
```bash
git clone https://github.com/Vigneshundagani/task-managment-microservices.git
cd task-managment-microservices
```

### Step 2: Spin Up the Containers
Run the following command from the root directory to build the JARs, frontend bundle, and spin up the complete architecture:
```bash
docker-compose up --build -d
```
- `--build`: Instructs Docker to build/rebuild the custom images.
- `-d`: Runs all containers in detached mode (background).

### Step 3: Verify Running Services
Wait a minute for Spring Boot services to boot up and register. Then open your browser:
* **React Web Console**: `http://localhost:3000` (Access the portal)
* **Eureka Service Registry**: `http://localhost:8761` (Confirm `api-gateway`, `user-service`, and `task-service` are active and registered)
* **API Gateway Port**: `http://localhost:8080`

### Step 4: Stop the Services
To stop and clean up containers, networks, and volumes:
```bash
docker-compose down
```

---

## 🔒 Security & Data Integrity Auditing
- **Zero Secrets Committed**: Application property files use development profiles relying on local development usernames and passwords (`root/root`) scoped inside Docker's internal bridge networks. No production credentials or API tokens are checked in.
- **Systematic Ignores**: Complete coverage in [`.gitignore`](file:///.gitignore) protecting files from containing personal IDE settings (`.idea/`, `.vscode/`), Maven artifact compilations (`target/`), Node package dependencies (`node_modules/`), and local environment configurations.

---

## 🔮 Future Enhancements
1. **Security Layer**: Integrate Spring Security with JWT (JSON Web Tokens) at the API Gateway to centrally validate user requests before forwarding.
2. **Resilience Patterns**: Implement Resilience4j (Circuit Breaker and Rate Limiter) in the API Gateway to handle fallback strategies and prevent cascade failures.
3. **Observability**: Add distributed tracing with Spring Cloud Sleuth/Micrometer and Zipkin for visual call path latency mapping.
4. **CI/CD Pipeline**: Automate build testing and deployment to cloud providers (AWS ECS / Azure App Services) using GitHub Actions.
