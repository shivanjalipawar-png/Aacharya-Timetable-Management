# Day-24 - Pagination and Sorting

## Topics Covered

- Pagination using Spring Data JPA
- Pageable Interface
- PageRequest
- Page Object
- Page.map() for Entity -> DTO conversion
- Sorting using Sort.by()
- Ascending and Descending sorting
- Pagination + Sorting integration

---

## Repository

Used built-in JpaRepository method:

findAll(Pageable pageable)

No custom query required.

---

## Service

Changed return type:

List<TimetableResponseDTO>

↓

Page<TimetableResponseDTO>

Used:

Page<Timetable> page = timetableRepository.findAll(pageable);

Converted Entity -> DTO using

page.map(...)

instead of manual for-loop.

---

## Controller

Accepted request parameters:

- page
- size
- sortBy
- direction

Created Sort object:

Sort.by(sortBy).ascending()

or

Sort.by(sortBy).descending()

Created Pageable using

PageRequest.of(page, size, sort)

---

## APIs Tested

GET /api/timetables?page=0&size=5

GET /api/timetables?page=1&size=5

GET /api/timetables?page=0&size=5&sortBy=startTime&direction=asc

GET /api/timetables?page=0&size=5&sortBy=startTime&direction=desc

GET /api/timetables?page=0&size=5&sortBy=classroom&direction=asc

---

## Key Learning

- Pageable stores page, size and sorting information.
- Page stores both records and pagination metadata.
- Page.map() converts Entity to DTO while preserving pagination details.
- Sorting should always be done by the database.