# Day-27 — Teacher Dynamic Filtering & API Enhancement

## Objective

Complete the Teacher API functionality by implementing specialization filtering, dynamic filtering, JPQL queries, DTO mapping, exception handling, Swagger documentation, and Postman testing.

---

## 1. Teacher API Features Completed

- Create Teacher
- Get all Teachers
- Get Teacher by ID
- Update Teacher
- Delete Teacher
- Get Teachers by specialization
- Dynamic filtering by specialization
- Dynamic filtering by qualification
- Dynamic filtering by batch ID
- Combined dynamic filtering

---

## 2. Teacher Specialization Filtering

### Repository

```java
List<Teacher> findBySpecialization(String specialization);