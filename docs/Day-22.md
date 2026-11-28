# Day-22 : Update Conflict Handling & Delete Timetable API

## Objective
Improve the Update Timetable API by preventing false conflict detection with the timetable being updated and implement Delete Timetable API.

---

## Features Implemented

### 1. Update Conflict Handling

Previously, while updating a timetable, the conflict queries were also checking the current timetable record, resulting in false conflict detection.

To solve this, separate JPQL queries were created for update operations.

Example:

```sql
AND t.timetableId <> :timetableId

This excludes the timetable currently being updated from conflict checking.

Implemented for:

Teacher Conflict
Batch Conflict
Classroom Conflict
2. Delete Timetable API

Implemented DELETE endpoint.

Controller

DELETE /api/timetables/{id}

Service Flow

Find timetable by ID
If timetable does not exist
Throw ResourceNotFoundException
Delete timetable
Log successful deletion
3. Logging

Added logs for:

Teacher conflict
Batch conflict
Classroom conflict
Update operation
Delete operation
Bugs Fixed
Bug 1

False conflict while updating timetable.

Reason:

Current timetable was also included in JPQL conflict queries.

Solution:

Created separate JPQL queries for Update using

AND t.timetableId <> :timetableId
Bug 2

DELETE API returned 404.

Reason:

Incorrect endpoint was used.

Wrong

/api/timetable/{id}

Correct

/api/timetables/{id}
Testing Performed

✓ Teacher Conflict

✓ Batch Conflict

✓ Classroom Conflict

✓ Update Timetable

✓ Delete Timetable

✓ Resource Not Found

Learning Outcome
Difference between Create and Update conflict validation
Importance of excluding current entity during update
REST DELETE API implementation
Resource existence validation
Debugging REST endpoint mapping
Better logging practices