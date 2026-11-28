# Day-21: Timetable Conflict Detection

## Objective
Implemented conflict detection while creating a timetable to prevent scheduling clashes.

---

## Features Implemented

### 1. Teacher Conflict Detection
- Added custom JPQL query in TimetableRepository.
- Checked if the same teacher already has a class during the requested time.
- Throws ConflictException if a conflict exists.

---

### 2. Batch Conflict Detection
- Added custom JPQL query.
- Prevents assigning multiple classes to the same batch at the same time.
- Returns HTTP 409 Conflict.

---

### 3. Classroom Conflict Detection
- Added JPQL query.
- Prevents assigning the same classroom to multiple classes simultaneously.
- Returns HTTP 409 Conflict.

---

## Conflict Logic

Two classes overlap if:

:startTime < existingEndTime
AND
:endTime > existingStartTime

If both conditions are true, a scheduling conflict exists.

---

## Custom Exception

Created:

ConflictException

Handled globally using:

GlobalExceptionHandler

Returns:

HTTP Status : 409 Conflict

Example:

{
    "status":409,
    "message":"Teacher already has a class during this time.",
    "timestamp":"..."
}

---

## APIs Tested

POST /api/timetables

Tested:

✔ Successful timetable creation

✔ Teacher Conflict

✔ Batch Conflict

✔ Classroom Conflict

✔ No Conflict

---

## Repository Methods

findTeacherConflicts()

findBatchConflicts()

findClassroomConflicts()

---

## Concepts Learned

- Custom JPQL Queries
- Scheduling Conflict Detection
- Time Overlap Logic
- HTTP 409 Conflict
- Custom Exceptions
- Global Exception Handling
- Repository Layer Design