# Postman Testing Guide

This guide explains how to test the Microservices via the API Gateway (Port 8080).

## 1. User Registration (User Service)
- **Method**: `POST`
- **URL**: `http://localhost:8080/api/users/register`
- **Body** (JSON):
```json
{
  "username": "admin",
  "password": "password123",
  "role": "Admin",
  "email": "admin@test.com"
}
```

## 2. User Login (User Service)
- **Method**: `POST`
- **URL**: `http://localhost:8080/api/users/login`
- **Body** (JSON):
```json
{
  "username": "admin",
  "password": "password123"
}
```

## 3. Create Task (Task Service)
- **Method**: `POST`
- **URL**: `http://localhost:8080/api/tasks`
- **Body** (JSON):
```json
{
  "title": "Complete Backend",
  "description": "Write Spring Boot services",
  "status": "Pending",
  "assignedUserId": 2
}
```

## 4. Get Tasks By User (Task Service)
- **Method**: `GET`
- **URL**: `http://localhost:8080/api/tasks/user/2`

## 5. Update Task Status (Task Service)
- **Method**: `PATCH`
- **URL**: `http://localhost:8080/api/tasks/1/status`
- **Body** (Text): `Completed`
- **Headers**: `Content-Type: text/plain`
