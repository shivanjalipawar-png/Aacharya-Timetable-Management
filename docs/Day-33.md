# Day-33 — JWT Role-Based Authorization

## Overview

Day-33 focused on extending JWT authentication with role-based authorization in the Timetable Management System.

The application supports three roles:

- ADMIN
- TEACHER
- STUDENT

Different roles have different permissions for accessing APIs.

---

## Authentication Flow

The authentication flow is:

Login
↓
Username + Password
↓
Authentication
↓
JWT generated
↓
JWT sent with API request
↓
JWT Authentication Filter
↓
User authenticated
↓
Role-based authorization
↓
Access granted or denied

---

## Roles

The application contains three roles:

- ADMIN
- TEACHER
- STUDENT

The User entity stores the role using:

```java
@Enumerated(EnumType.STRING)
private Role role;

Day-33 Testing
ADMIN
GET /batches → 200
POST /batches → Successful
TEACHER
GET /batches → 200
POST /batches → 403 Forbidden
STUDENT
GET /batches → 200
POST /batches → 403 Forbidden
No JWT
Protected API → 401 Unauthorized
Day-33 Outcome

Successfully implemented and tested:

JWT authentication
Role-based authorization
ADMIN permissions
TEACHER permissions
STUDENT permissions
401 Unauthorized handling
403 Forbidden handling
Stateless security
Protected REST APIs

Day-33 completed successfully.