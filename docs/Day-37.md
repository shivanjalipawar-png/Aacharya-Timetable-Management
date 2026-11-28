# Day-37: Authentication and Authorization Improvements

## Objective

Improve the security and design of the authentication system by separating DTOs from entities, adding validation, preventing role manipulation during registration, and testing JWT-based role authorization.

---

## 1. Created UserRequestDTO

Created:

`UserRequestDTO.java`

Purpose:

- Accept username and password during registration.
- Prevent clients from directly sending a User entity.
- Prevent clients from choosing their own role.

Fields:

- username
- password

The DTO does not contain `role`.

---

## 2. Updated User Registration

Changed the registration flow from:

User entity → Controller → Service

to:

UserRequestDTO → Controller → AuthService → User entity → Database

The service now creates the User entity internally.

---

## 3. Prevented Role Manipulation

Previously, the registration request could contain:

```json
{
    "username": "user",
    "password": "password",
    "role": "ADMIN"
}