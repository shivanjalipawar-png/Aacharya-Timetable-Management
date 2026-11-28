# Day-25 Notes

## Topics Covered

- Pagination
- Pageable
- Page
- PageRequest
- Sorting
- JPQL
- Dynamic Filtering
- Optional RequestParam
- DTO Mapping
- Logging
- Exception Handling

---

## Pagination

Improves performance by loading only a subset of records.

Classes:

- Pageable
- Page
- PageRequest

---

## Sorting

Ascending

```java
Sort.by(sortBy).ascending();
```

Descending

```java
Sort.by(sortBy).descending();
```

## JPQL

Queries Entity Objects.

Example

```java
SELECT t FROM Timetable t
```

## Dynamic Filtering

```java
@RequestParam(required = false)
```

JPQL

```java
WHERE
(:teacherId IS NULL OR t.teacher.teacherId=:teacherId)
AND
(:batchId IS NULL OR t.batch.batchId=:batchId)
```

## Benefits

- Flexible API
- Better maintainability
- Cleaner repository

## APIs Completed

- Pagination
- Sorting
- Teacher Filter
- Batch Filter
- Teacher + Batch Filter
- No Filter