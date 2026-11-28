# Day-26 — Dynamic Timetable Filtering

## Goal

Implemented and tested a dynamic filtering API for the Timetable entity using optional filters:

- `teacherId`
- `batchId`
- `day`
- `subjectId`
- `classroom`

`classroom` is a field of the `Timetable` entity, not a separate entity.

---

# 1. Dynamic Filtering API

## Endpoint

```text
GET /api/timetables/filter