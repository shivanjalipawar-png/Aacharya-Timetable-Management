# Day-20 – Custom Repository Methods & Timetable Search APIs

## Objectives

- Learn Spring Data JPA derived query methods
- Search timetables using Teacher, Batch, and Subject
- Test custom APIs in Swagger

---

## Repository Methods

```java
findByTeacher_TeacherId(Long teacherId)

findByBatch_BatchId(Long batchId)

findBySubject_SubjectId(Long subjectId)
```

Service Methods

Implemented

getTimetableByTeacher()
getTimetableByBatch()
getTimetableBySubject()

Each method

fetches records
throws ResourceNotFoundException if empty
converts Entity → DTO
logs request and response
Controller APIs
GET /api/timetables/teacher/{teacherId}

GET /api/timetables/batch/{batchId}

GET /api/timetables/subject/{subjectId}

Testing

Verified using Swagger.

Tested

Teacher search
Batch search
Subject search
Invalid Subject ID (404)
Learning Outcomes
Spring Data JPA method naming
Entity relationship traversal
DTO conversion
Logging
Exception Handling
API testing