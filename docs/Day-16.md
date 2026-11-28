
# Day-16: Subject Module Refactoring using DTO Architecture

## 📅 Date
30 July 2026

---

# Objective

Refactor the Subject module by replacing Entity-based API communication with DTO (Data Transfer Object) architecture to achieve a clean, secure, and industry-standard REST API.

---

# Topics Covered

- DTO (Data Transfer Object)
- RequestDTO & ResponseDTO
- Entity to DTO Mapping
- DTO to Entity Mapping
- Service Layer Refactoring
- Controller Layer Refactoring
- NullPointerException Debugging
- Swagger CRUD Testing

---

# Implemented DTO Classes

## SubjectRequestDTO

Created a request DTO containing only the fields required from the frontend.

### Fields

- subjectName
- subjectCode
- credits
- teacherId

### Validation Used

- @NotBlank
- @NotNull

---

## SubjectResponseDTO

Created a response DTO to send clean data back to the frontend.

### Fields

- subjectId
- subjectName
- subjectCode
- credits
- batchName

---

# SubjectService Refactoring

Updated all CRUD operations to use DTOs instead of directly exposing the Subject entity.

## POST

Flow:

RequestDTO
↓

Subject Entity

↓

Teacher fetched using teacherId

↓

Subject saved

↓

ResponseDTO returned

---

## GET ALL

Converted every Subject entity into SubjectResponseDTO before returning the list.

---

## GET BY ID

Fetched Subject entity and converted it into SubjectResponseDTO.

---

## UPDATE

Accepted SubjectRequestDTO

↓

Updated Subject Entity

↓

Saved changes

↓

Returned SubjectResponseDTO

---

## DELETE

Deleted Subject by ID.

Returned HTTP 204 (No Content).

---

# SubjectController Refactoring

Updated all endpoints.

## POST

```
POST /subjects
```

Input:

SubjectRequestDTO

Output:

SubjectResponseDTO

Status:

201 Created

---

## GET ALL

```
GET /subjects
```

Output:

List<SubjectResponseDTO>

Status:

200 OK

---

## GET BY ID

```
GET /subjects/{id}
```

Output:

SubjectResponseDTO

Status:

200 OK

---

## PUT

```
PUT /subjects/{id}
```

Input:

SubjectRequestDTO

Output:

SubjectResponseDTO

Status:

200 OK

---

## DELETE

```
DELETE /subjects/{id}
```

Output:

No Response Body

Status:

204 No Content

---

# Debugging

## Problem

Received:

```
500 Internal Server Error
```

Root Cause:

```
NullPointerException

Teacher.getBatch() returned null
```

Some teachers in the database were not assigned to any batch.

The application attempted to execute:

```
teacher.getBatch().getBatchName()
```

which caused the exception.

---

## Solution

Added a null check before accessing Batch.

```
if(subject.getTeacher().getBatch() != null)
{
    response.setBatchName(
        subject.getTeacher().getBatch().getBatchName()
    );
}
```

This prevented the application from crashing when batch information was unavailable.

---

# Swagger Testing

Successfully tested all Subject APIs.

✅ POST

✅ GET ALL

✅ GET BY ID

✅ PUT

✅ DELETE

Verified:

- Correct HTTP Status Codes
- Proper DTO Responses
- Database Operations
- Exception Handling

---

# HTTP Status Codes Used

| Status Code | Meaning |
|-------------|---------|
|200|Successful GET/PUT|
|201|Resource Created|
|204|Resource Deleted|
|404|Resource Not Found|
|500|Internal Server Error|

---

# Key Learnings

- Difference between Entity and DTO
- Difference between RequestDTO and ResponseDTO
- Why DTOs improve security and maintainability
- Entity ↔ DTO Mapping
- Repository usage inside Service
- ResponseEntity usage
- REST API response standards
- Debugging NullPointerException
- Swagger API Testing

---

# Outcome

Successfully migrated the Subject module to DTO architecture following Spring Boot best practices.

All CRUD APIs are working correctly and verified using Swagger.

---

# Git Commit

```
Day-16: Refactored Subject module using RequestDTO and ResponseDTO
```

---

# Status

✅ Day-16 Completed Successfully