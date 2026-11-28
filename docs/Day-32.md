# Day-32 — JWT Authentication & Role-Based Authorization

## Objective

Implement and test JWT-based authentication and role-based authorization in the Timetable Management System.

---

## What Was Implemented

- BCrypt password encoding
- User authentication
- AuthenticationManager
- JWT generation
- JWT validation
- JWT Bearer authentication
- Stateless session management
- Protected APIs
- Role-based authorization
- 401 and 403 security handling

---

## Authentication Flow

```text
Login
  ↓
AuthenticationManager
  ↓
CustomUserDetailsService
  ↓
UserRepository
  ↓
BCrypt password verification
  ↓
JWT generated
  ↓
Client sends Bearer JWT
  ↓
JwtAuthenticationFilter
  ↓
JWT validation
  ↓
User loaded from database
  ↓
SecurityContext
  ↓
Authorization



---

# 3. Most important: Git commit

And **yes, you absolutely should commit today's work.**

You should **NOT skip the commit just because JWT tokens were generated during testing.**

The rule is:

> **Commit the code/configuration, but NEVER commit actual JWT tokens, passwords, secret keys, or other credentials.**

Your JWT that you copied into Postman is just test data. It doesn't need to go into Git.

### Before committing

Check your project for:

```text
JWT token
password
secret key
API keys
.env files.



Important Classes
PasswordConfig

Responsible for:

PasswordEncoder
DaoAuthenticationProvider
AuthenticationManager
SecurityFilterChain
Session management
Authorization rules
JWT filter configuration
CustomUserDetailsService

Loads users from the database and converts them into Spring Security UserDetails.

.roles(user.getRole().name())

For database role:

ADMIN

Spring Security creates:

ROLE_ADMIN
JwtAuthenticationFilter

Responsible for:

Reading Authorization header
Extracting Bearer token
Extracting username from JWT
Loading user from database
Validating JWT
Creating Authentication object
Setting Authentication in SecurityContext
Security Rules
Public APIs
/api/auth/**
/swagger-ui/**
/v3/api-docs/**
/error
ADMIN only
POST /batches
PUT /batches/**
DELETE /batches/**
Authenticated users
GET /batches/**

Roles:

ADMIN
TEACHER
STUDENT
Authentication vs Authorization

Authentication answers:

Who are you?

Authorization answers:

What are you allowed to do?

HTTP Security Responses
401 Unauthorized

Occurs when authentication is missing or invalid.

Tested:

No JWT → 401
Invalid JWT → 401
403 Forbidden

Occurs when the user is authenticated but does not have sufficient permissions.

Example:

TEACHER → POST /batches → 403
JWT Request Format
Authorization: Bearer <JWT>
Stateless Authentication

Configured using:

SessionCreationPolicy.STATELESS

The server does not maintain a traditional login session.

Each protected request contains the JWT.

BCrypt

Passwords are not stored as plain text.

Example:

Test@123
   ↓
BCrypt
   ↓
$2a$10$...

BCrypt is a one-way password hashing mechanism.

Day-32 Testing
Test	Expected	Result
No JWT → GET /batches	401	PASS
Valid JWT → GET /batches	200	PASS
Invalid JWT → GET /batches	401	PASS
ADMIN JWT → POST /batches	200/201	PASS
ADMIN role authorization	Allowed	PASS




