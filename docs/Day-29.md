# Day-29 — Timetable Management

## Objective

Completed Timetable database implementation, timetable data insertion, SQL querying, sorting, relationship verification and database testing.

---

## 1. Timetable Management

### Timetable Entity

The Timetable entity contains:

* timetableId
* classroom
* day
* startTime
* endTime
* batch
* subject
* teacher

The Timetable entity is connected with Batch, Subject and Teacher entities.

---

## 2. Timetable Relationships

Timetable maintains relationships with:

* Batch
* Subject
* Teacher

Relationship structure:

```text
Timetable → Batch
Timetable → Subject
Timetable → Teacher
```

The timetable table stores:

* batch_id
* subject_id
* teacher_id

as references to the corresponding entities.

---

## 3. Timetable Database Table

Verified the `timetable` table in MySQL.

The table contains:

* timetable_id
* classroom
* day
* start_time
* end_time
* batch_id
* subject_id
* teacher_id

The table structure and relationships were successfully verified.

---

## 4. Timetable Data Insertion

Inserted timetable records containing:

* Batch
* Subject
* Teacher
* Classroom
* Day
* Start time
* End time

Verified that the records were successfully stored in the database.

---

## 5. Timetable Data Retrieval

Tested timetable data retrieval using:

```sql
SELECT *
FROM timetable;
```

The expected timetable records were successfully displayed.

---

## 6. Timetable Sorting

Tested timetable records using:

```sql
SELECT *
FROM timetable
ORDER BY day, start_time;
```

This sorts the timetable records based on:

1. Day
2. Start time

The expected sorted output was successfully received.

---

## 7. Timetable Database Verification

Verified that:

* Timetable records are stored correctly
* Batch IDs are correctly associated
* Subject IDs are correctly associated
* Teacher IDs are correctly associated
* Classroom information is stored correctly
* Day and time information is stored correctly

---

## 8. Timetable Conflict Concept

A timetable conflict can occur when the same:

* Teacher
* Classroom
* Batch

is assigned to overlapping time slots.

The general time-overlap condition is:

```text
existing_start < new_end
AND
existing_end > new_start
```

This concept can be used to prevent conflicting timetable entries during timetable creation.

---

## 9. SQL Testing

Tested:

* Timetable data retrieval
* Timetable sorting
* Day-wise ordering
* Start-time ordering
* Timetable relationships
* Stored timetable records

All tested queries produced the expected results.

---

## Key Learning

Day-29 focused on:

1. Timetable entity and database design
2. Entity relationships
3. Foreign-key relationships
4. Timetable data insertion
5. SQL data retrieval
6. `ORDER BY` with multiple columns
7. Timetable sorting
8. Database verification
9. Timetable conflict concept
10. SQL testing
