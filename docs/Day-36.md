# Day-36 – Swagger/OpenAPI Integration & JWT Security Testing

## 1. Objective

Today's goal was to integrate Swagger/OpenAPI documentation into the
Aacharya Timetable Management backend and test the existing JWT-based
authentication and role-based authorization through Swagger UI.

---

# 2. Step 1 – Check Existing Dependencies

First, checked the existing `pom.xml`.

The project already contained the required Spring Boot dependencies:

- Spring Data JPA
- Spring WebMVC
- Spring Security
- Spring Validation
- JJWT
- MySQL Connector
- Lombok

Added/verified SpringDoc OpenAPI dependency:

```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.8.11</version>
</dependency>

#Step 15 – Understand Complete JWT Request Flow

The complete flow in our project is:

User Login
    ↓
POST /api/auth/login
    ↓
AuthenticationManager
    ↓
Username + Password verified
    ↓
JwtService generates JWT
    ↓
JWT returned to client
    ↓
Client sends JWT with protected request
    ↓
JwtAuthenticationFilter
    ↓
Extract JWT
    ↓
Validate JWT
    ↓
Extract username
    ↓
Load UserDetails
    ↓
Create Authentication object
    ↓
Set SecurityContext
    ↓
Spring Security checks authorization
    ↓
Controller executes


# Step 2 – Swagger JWT Testing Flow

Today's complete Swagger testing flow:

Open Swagger UI
       ↓
POST /api/auth/login
       ↓
Copy JWT
       ↓
Click Authorize 🔒
       ↓
Enter JWT
       ↓
Call protected endpoint
       ↓
JwtAuthenticationFilter validates JWT
       ↓
Spring Security checks role
       ↓
200 / 403 / 401