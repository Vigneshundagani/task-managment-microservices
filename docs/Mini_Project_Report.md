# B.Tech Mini-Project Report

## Project Title
**Container-Based Microservices Deployment for Cloud Applications**

## 1. Introduction
The objective of this project is to design and implement a scalable, distributed Task Management System using a Microservices Architecture. Traditional monolithic applications face challenges in scalability and maintainability. This project solves these issues by breaking the application into independent services communicating through an API Gateway.

## 2. Technologies Used
- **Frontend**: React.js, Axios, Modern CSS
- **Backend**: Java, Spring Boot, Spring Data JPA
- **Database**: MySQL 8.0
- **Microservices Tools**: Spring Cloud Gateway, Netflix Eureka
- **Deployment**: Docker, Docker Compose

## 3. System Modules
1. **Eureka Discovery Server**: Acts as a telephone directory for the microservices.
2. **API Gateway**: Provides a single unified entry point for the React frontend, handling CORS and routing.
3. **User Service**: Manages Admin and Employee authentication and profiles. Connected to an isolated `user_db`.
4. **Task Service**: Manages the creation and assignment of tasks. Connected to an isolated `task_db`.
5. **Frontend UI**: A React-based Single Page Application (SPA) providing role-based dashboards.

## 4. Conclusion
This project successfully demonstrates the implementation of a modern cloud-native application. By using Docker containerization, the application is platform-independent and can be easily scaled or deployed to cloud providers like AWS or Azure.
