
# Day-17 Interview Notes
## Topic: Batch Management Module (Spring Boot)

---

# 1. Why do we use DTOs?

DTO (Data Transfer Object) is used to transfer data between the client and the server without exposing the Entity directly.

Benefits:
- Hides database structure
- Improves security
- Transfers only required data
- Makes APIs cleaner
- Easy validation using Bean Validation

---

# 2. Difference between RequestDTO and ResponseDTO

RequestDTO
- Receives data from client
- Used in POST and PUT APIs
- Contains validation annotations

ResponseDTO
- Sends data to client
- Used in GET APIs and API responses
- Does not require validation annotations

---

# 3. CRUD Operations in Batch Module

Implemented:

- Create Batch
- Get All Batches
- Get Batch By ID
- Update Batch
- Delete Batch

---

# 4. Controller Responsibilities

Controller should:
- Receive HTTP Request
- Accept RequestDTO
- Call Service
- Return ResponseDTO
- Return proper HTTP Status Code

Controller should NOT:
- Write business logic
- Access Repository directly

---

# 5. Service Responsibilities

Service should:
- Perform business logic
- Validate data
- Convert Entity ↔ DTO
- Throw exceptions
- Call Repository

---

# 6. Repository Responsibilities

Repository communicates with the database.

Example:

batchRepository.findAll();

batchRepository.findById(id);

batchRepository.save(batch);

batchRepository.delete(batch);

---

# 7. HTTP Status Codes

200 OK
- GET
- PUT

201 Created
- POST

204 No Content
- DELETE

400 Bad Request
- Invalid request

404 Not Found
- Resource not found

500 Internal Server Error
- Server-side exception

---

# 8. Logger

Logger is used to record application events.

Example:

logger.info("Saving batch: {}", batch.getBatchName());

Benefits:
- Debugging
- Monitoring
- Production logs

---

# 9. Exception Handling

Used:

ResourceNotFoundException

Thrown when:

Batch batch = batchRepository.findById(id).orElse(null);

if(batch == null){
    throw new ResourceNotFoundException(...);
}

---

# 10. DTO Mapping

Entity → ResponseDTO

BatchResponseDTO response = new BatchResponseDTO();

response.setBatchId(batch.getBatchId());

response.setBatchName(batch.getBatchName());

response.setCourse(batch.getCourse());

---

# 11. ResponseEntity

Used to send:
- Response Body
- HTTP Status

Example:

return ResponseEntity.status(HttpStatus.OK)
        .body(response);

---

# 12. Difference between GET ALL and GET BY ID

GET ALL

Returns:

List<BatchResponseDTO>

Controller:

ResponseEntity<List<BatchResponseDTO>>

--------------------------------

GET BY ID

Returns:

BatchResponseDTO

Controller:

ResponseEntity<BatchResponseDTO>

---

# 13. Validation

@NotBlank

Used for String values.

Example:

@NotBlank
private String batchName;

--------------------------------

@NotNull

Used for Objects.

Example:

@NotNull
private Long batchId;

---

# 14. Common Mistakes I Learned Today

❌ Returning Entity from Controller

✔ Return ResponseDTO

--------------------------

❌ Using ResponseDTO in POST Request

✔ Use RequestDTO

--------------------------

❌ Forgetting batchRepository.save()

✔ Save entity before returning response

--------------------------

❌ Forgetting to add response object into List

✔ responseList.add(response);

--------------------------

❌ Forgetting to start Spring Boot application

Swagger showed:

Reload Page

Reason:

Application was not running.

Lesson:

Always verify application is running before debugging Swagger.

---

# 15. Interview Questions

Q1. Why use DTO instead of Entity?

Q2. Difference between RequestDTO and ResponseDTO?

Q3. Why use ResponseEntity?

Q4. Difference between 200, 201 and 204?

Q5. Why use Logger?

Q6. Why use Service Layer?

Q7. Why use Repository Layer?

Q8. Explain CRUD flow in Spring Boot.

Q9. Why is validation done in RequestDTO?

Q10. Explain Batch module architecture.

---

# Day-17 Summary

Completed:
✔ BatchRequestDTO
✔ BatchResponseDTO
✔ BatchService
✔ BatchController
✔ CRUD APIs
✔ Swagger Testing
✔ DTO Mapping
✔ Logging
✔ Exception Handling

Next:
➡ Day-18 — Timetable Management Module