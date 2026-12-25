# Aacharya Academy: Timetable Management (Backend)

REST API for managing batches, subjects, teachers and weekly timetables, with role-based access (Admin / Teacher / Student), JWT login and automatic conflict detection.

**Live backend:** https://aacharya-timetable-management-production.up.railway.app

## Tech Stack
- Java 26, Spring Boot 4.1.0, Spring Security (JWT), Maven
- Spring Data JPA / Hibernate
- MySQL
- Hosting: Railway (backend + MySQL)

## Features
- JWT login with BCrypt password hashing
- Role-based access control: ADMIN (full access), TEACHER, STUDENT
- CRUD for batches, subjects, teachers, timetable slots and students
- Conflict detection: the same teacher or the same batch cannot have overlapping slots (returns `409 Conflict`)
- Server-side validation on all request bodies

## Demo Login (for evaluation)
| Role | Username | Password |
|---|---|---|
| Admin | `superadmin` | `Admin@123` |
| Student | `student1` | `Student@123` |

## Run Locally
1. Install Java 26 and MySQL, then create a database.
2. Set these environment variables (or edit `application.properties`):
   ```
   SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/<db_name>
   SPRING_DATASOURCE_USERNAME=<user>
   SPRING_DATASOURCE_PASSWORD=<password>
   JWT_SECRET=<at least 32 characters>
   ```
3. Run `cd Backend/timetablemanagement`, then `./mvnw spring-boot:run`.
4. The API starts at `http://localhost:8080`.

## Deployment (Railway)
- Deployed from GitHub; Railway rebuilds on every push.
- MySQL runs as a separate Railway service, connected through the variables above (`${{MySQL.MYSQLHOST}}` and similar references).
- Public domain on port 8080.

## API Overview
Send `Authorization: Bearer <token>` on every endpoint except login.

### Auth
| Method | Path | Body |
|---|---|---|
| POST | `/api/auth/login` | `{ "username": "...", "password": "..." }` |

### Users and Students (Admin)
| Method | Path | Body |
|---|---|---|
| POST | `/api/users` | `{ "username", "password", "role", "teacherId", "batchId" }` |
| POST | `/api/students` | `{ "name", "email", "phone", "username", "password", "batchId" }` |

### Batches
| Method | Path | Notes |
|---|---|---|
| POST | `/api/batches` | Admin. `{ "batchName", "course" }` |
| GET | `/api/batches`, `/api/batches/{id}` | All roles |
| GET | `/api/batches/course/{course}`, `/api/batches/name/{name}`, `/api/batches/filter` | All roles |
| PUT / DELETE | `/api/batches/{id}` | Admin |

### Teachers
| Method | Path | Body |
|---|---|---|
| POST | `/api/teachers` | `{ "teacherName", "email", "phone", "qualification", "specialization", "batchId" }` |
| GET | `/api/teachers` | All roles |
| PUT / DELETE | `/api/teachers/{id}` | Admin |

### Subjects
| Method | Path | Body |
|---|---|---|
| POST | `/api/subjects` | `{ "subjectName", "subjectCode", "teacherId", "credits" }` |
| GET | `/api/subjects` | All roles |
| PUT / DELETE | `/api/subjects/{id}` | Admin |

### Timetable
| Method | Path | Body |
|---|---|---|
| POST | `/api/timetables` | `{ "day": "MONDAY", "startTime": "09:00:00", "endTime": "10:00:00", "classroom": "Room 101", "teacherId", "batchId", "subjectId" }` |
| GET | `/api/timetables` | All roles |
| PUT / DELETE | `/api/timetables/{id}` | Admin |

`day` is `MONDAY` to `SATURDAY`. Times use `HH:mm:ss`. Overlapping slots for the same teacher or batch return `409`.

## User Guide
1. Log in as admin to get a token.
2. Create a batch, then a teacher, then a subject, then timetable slots.
3. Create student accounts with `POST /api/students`.
4. Students and teachers log in with their own credentials and can only read data; write operations return `403`.

## Repository
Public GitHub repository with regular commits. See the commit history for development progress.
