# Day-34 — JWT Authentication & Role-Based Authorization

## Objective

Improve and verify JWT authentication and role-based authorization in the Timetable Management System.

---

## Work Completed

### 1. JWT Authentication

Reviewed and improved:

- JwtService
- JwtAuthenticationFilter
- CustomUserDetailsService
- AuthService
- PasswordConfig

JWT flow:

Client → Login → AuthenticationManager → JWT → Client

For protected APIs:

Client → Bearer JWT → JwtAuthenticationFilter → SecurityContext → Authorization

---

## 2. Stateless Authentication

Configured:

```java
SessionCreationPolicy.STATELESS

