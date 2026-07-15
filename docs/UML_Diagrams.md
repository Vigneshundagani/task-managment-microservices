# UML Diagrams

## 1. System Architecture Diagram

```text
[ React Frontend (Port 3000) ]
            |
            v
[ API Gateway (Port 8080) ] <----> [ Eureka Registry (Port 8761) ]
            |
      +-----+-----+
      |           |
      v           v
[ User Service ] [ Task Service ]
  (Port 8081)     (Port 8082)
      |           |
      v           v
[  User DB  ]   [  Task DB  ]
  (MySQL)         (MySQL)
```

## 2. Use Case Diagram

```text
Actor: Admin
- Login
- Create User
- Assign Task
- View All Tasks

Actor: Employee
- Login
- View Assigned Tasks
- Update Task Status to In Progress / Completed
```

## 3. Sequence Diagram (Employee Updating Task)

```text
Employee -> Frontend: Clicks "Update Status"
Frontend -> API Gateway: PATCH /api/tasks/1/status
API Gateway -> Eureka: Where is Task Service?
Eureka -> API Gateway: Return IP/Port 8082
API Gateway -> Task Service: Forward PATCH Request
Task Service -> Task DB: Update Row in Tasks Table
Task DB -> Task Service: Success
Task Service -> API Gateway: 200 OK
API Gateway -> Frontend: 200 OK
Frontend -> Employee: Show Success Alert
```
