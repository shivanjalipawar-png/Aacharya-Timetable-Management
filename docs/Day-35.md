# Day-35 – Global Exception Handling & Validation

## Objective

Improve API error handling and provide consistent error responses.

## Work Completed

- Improved `GlobalExceptionHandler`
- Added handling for `ResourceNotFoundException`
- Added handling for `MethodArgumentNotValidException`
- Added handling for `ConflictException`
- Added handling for `DataIntegrityViolationException`
- Improved `ErrorResponse` to support validation errors
- Added `@JsonInclude(JsonInclude.Include.NON_NULL)`
- Validation errors now return field-wise error messages
- Improved duplicate username handling using `ConflictException`

## Error Responses Tested

| Situation | Status |
|---|---:|
| Validation failure | 400 |
| Resource not found | 404 |
| Business conflict | 409 |
| Database integrity violation | 409 |

## Validation Response Example

```json
{
    "message": "Validation failed",
    "status": 400,
    "timestamp": "2026-08-21T...",
    "errors": {
        "batchId": "Batch is required",
        "teacherId": "teacher is required"
    }
}