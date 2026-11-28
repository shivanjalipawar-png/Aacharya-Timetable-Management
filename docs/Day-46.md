
Day -46 (not official ): 31/10/2026

Today, we implemented and tested ADMIN-controlled user account creation in the Acharya Academy Timetable Management System.
1. Changes implemented
1. Removed public registration
- Removed the public /api/auth/register endpoint.
- Preserved the existing login API.
- All registered users can still log in.
2. Implemented ADMIN-controlled account creation
- Added POST /api/users.
- Only ADMIN can create new accounts.
- ADMIN can create STUDENT, TEACHER, and other ADMIN accounts.
- Passwords are encrypted using BCrypt before saving.
- User responses return safe details without exposing passwords.
3. Added validation
- Username is mandatory.
- Password is mandatory.
- Role is mandatory.
- Duplicate usernames are rejected.
- Invalid roles are rejected.
4. Updated security configuration
- Login remains publicly accessible.
- User creation requires ADMIN authorization.
- Existing GET permissions for users and other APIs are preserved.
- Existing JWT authentication and role-based security remain in place.
2. Postman testing completed
Test scenario	Expected status	Actual result
ADMIN creates STUDENT	201	Passed
ADMIN creates TEACHER	201	Passed
ADMIN creates another ADMIN	201	Passed
STUDENT creates a user	403	Passed
TEACHER creates a user	403	Passed
Missing role	400	Passed
Duplicate username	409	Passed
Missing password	400	Passed
Invalid role	400	Passed
Incorrect login credentials	401	Passed
User creation without JWT	401	Passed
STUDENT accesses GET batches	200	Passed
TEACHER accesses GET batches	200	Passed
STUDENT creates a batch	403	Passed

3. Git commit
Commit created
Successful

Commit ID: 1145c00

Commit message:

Add admin user creation(Admin acess only)

Files committed: 5
- PasswordConfig.java
- AuthController.java
- UserController.java
- UserRequestDTO.java
- AuthService.java

The commit was created successfully. The GitHub push is still to be confirmed.
4. Important decisions made
- No public self-registration.
- ADMIN manages account creation and role assignment.
- STUDENT and TEACHER cannot create accounts.
- Existing users and database records were preserved.
- Frontend was not modified as part of today's backend work.
5. What we can do next
1. Confirm the GitHub push.
2. Complete remaining existing API permission checks, including TEACHER write restrictions and ADMIN access.
3. Review the final backend implementation.
4. Move towards backend completion and frontend integration.

Today's achievement
You successfully implemented an ADMIN-controlled user management feature, added validation and security restrictions, tested important success and failure scenarios in Postman, and created a Git commit.

Today's main learning: Spring Security role-based authorization, JWT authentication, BCrypt password encoding, DTO validation, HTTP status codes, and Git staging/committing.