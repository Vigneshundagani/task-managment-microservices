# Viva Questions and Answers

## 1. What is a Microservices Architecture?
**Answer**: It is an architectural style that structures an application as a collection of loosely coupled, independently deployable services. Each service handles a specific business function (e.g., User Service, Task Service).

## 2. Why did you use Docker for this project?
**Answer**: Docker packages the application and its dependencies into a standard unit called a container. It solves the "it works on my machine" problem, ensuring the project runs identically on any system.

## 3. What is the role of the Eureka Server?
**Answer**: In a microservices environment, IPs and ports can change dynamically. Eureka acts as a Service Registry. Services register themselves with Eureka, and other services query Eureka to find them without hardcoding URLs.

## 4. What is the API Gateway, and why not let React call the services directly?
**Answer**: The API Gateway acts as a single entry point for the frontend. If React called services directly, it would need to know the IP and port of every single service (8081, 8082, etc.). The Gateway hides internal architecture, handles CORS, and routes traffic automatically.

## 5. How are the User Service and Task Service databases separated?
**Answer**: True microservices share nothing. I configured the `docker-compose.yml` and `application.properties` so the User Service uses `user_db` and the Task Service uses `task_db`. If one database goes down, the other service can still function.

## 6. How did you handle exceptions in Spring Boot?
**Answer**: I used `@RestControllerAdvice` to create a `GlobalExceptionHandler`. This intercepts exceptions like `ResourceNotFoundException` and formats them into a clean JSON response instead of a raw HTML error page.

## 7. What is `@CrossOrigin("*")`?
**Answer**: It allows our Spring Boot controllers to accept HTTP requests from a different origin (domain/port). Since our React app runs on port 3000 and the backend on 8080/8081, we need this to prevent the browser from blocking the request due to CORS policies.
