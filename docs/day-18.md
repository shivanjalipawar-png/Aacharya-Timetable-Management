
# Day-18 Notes

## Topics Covered

- Timetable Entity Creation
- Entity Relationships
- @ManyToOne Mapping
- @JoinColumn Annotation
- DayOfWeek Enum
- LocalTime
- RequestDTO
- ResponseDTO
- Validation Annotations

## Important Annotations

@Entity
@Id
@GeneratedValue
@ManyToOne
@JoinColumn
@NotNull
@NotBlank

## Relationships

Teacher 1 ---- * Timetable

Batch 1 ---- * Timetable

Subject 1 ---- * Timetable

## Why @ManyToOne?

Many timetable entries can belong to one teacher.

Many timetable entries can belong to one batch.

Many timetable entries can belong to one subject.

## Why use IDs in RequestDTO?

Frontend sends IDs.

Backend fetches complete entities.

## Why use names in ResponseDTO?

Frontend displays names instead of IDs.

Teacher Name

Batch Name

Subject Name

Room

## Key Learning

Never expose Entity directly.

Always use DTOs.

Backend is responsible for converting IDs into Entities.