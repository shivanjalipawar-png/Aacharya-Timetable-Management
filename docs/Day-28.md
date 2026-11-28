# Day-28 — Batch & Subject Management

## Objective

Completed Batch and Subject entity functionality including CRUD operations, filtering, dynamic filtering, exception handling and API testing.

---

## 1. Batch Management

### Batch Entity

The Batch entity contains:

- batchId
- batchName
- course

### CRUD Operations

Implemented:

- Create Batch
- Get All Batches
- Get Batch By ID
- Update Batch
- Delete Batch

### Batch Filtering

Implemented filtering based on:

- Batch name
- Course
- Batch name + course

Dynamic filtering supports optional parameters.

Example:

GET /batches/filter?name=Java Full Stack&course=Java

---

## 2. Batch Delete Conflict Handling

While testing DELETE /batches/{id}, a batch could not be deleted because it was referenced by other records.

Initially this produced an Internal Server Error (500).

Implemented ConflictException handling in GlobalExceptionHandler.

The API now returns:

HTTP 409 Conflict

Example:

{
    "status": 409,
    "message": "Cannot delete batch because it is referenced by other records."
}

This provides a meaningful response instead of exposing a database constraint error.

---

## 3. Subject Management

### Subject Entity

The Subject entity contains:

- subjectId
- subjectName
- subjectCode
- credits
- teacher

Subject has a ManyToOne relationship with Teacher.

Relationship:

Subject → Teacher → Batch

---

## 4. Subject CRUD

Implemented:

- Create Subject
- Get All Subjects
- Get Subject By ID
- Update Subject
- Delete Subject

---

## 5. Subject Filtering

Implemented:

### Get by Subject Name

GET /subjects/name/{subjectName}

### Get by Subject Code

GET /subjects/code/{subjectCode}

---

## 6. Dynamic Subject Filtering

Implemented dynamic filtering using optional request parameters:

- subjectName
- subjectCode
- credits
- teacherId

Example:

GET /subjects/filter?subjectName=Java

GET /subjects/filter?credits=4

GET /subjects/filter?teacherId=4

Multiple filters can also be combined:

GET /subjects/filter?subjectName=Java&credits=4

All filters:

GET /subjects/filter?subjectName=Java&subjectCode=CS101&credits=4&teacherId=4

---

## 7. Dynamic Filtering Logic

JPQL uses:

(:parameter IS NULL OR entity.field = :parameter)

This allows the API to apply only the filters provided by the client.

If a parameter is NULL, that filter is ignored.

If a parameter has a value, the corresponding condition is applied.

---

## 8. API Testing

Tested:

- Batch CRUD APIs
- Batch filtering
- Batch dynamic filtering
- Batch delete conflict handling
- Subject CRUD APIs
- Subject name filtering
- Subject code filtering
- Subject dynamic filtering
- Multiple-filter combinations
- Invalid/non-existing filter values

All tested APIs produced the expected results.

---

## Key Learning

Day-28 focused on:

1. Entity relationships
2. CRUD implementation
3. Dynamic filtering
4. JPQL
5. Optional request parameters
6. Foreign-key constraints
7. HTTP 409 Conflict
8. Exception handling
9. API testing