# Project Structure

## Backend

`backend/server.js` runs both:

- Static frontend pages from `frontend`
- API routes for meet creation and listing

API routes:

```text
GET  /api/health
GET  /api/meets
POST /api/meets
GET  /api/meets/room/:roomName
POST /api/meets/:id/end
```

Meet data is stored in:

```text
backend/data/meets.json
```

## Frontend

All user-facing pages are in `frontend`.

Main pages:

```text
index.html              Home page
mentors.html            Find teachers/mentors
teacher-detail.html     Teacher details
host-meet.html          Host a new meet
meets.html              Available meets
video-call.html         Join Jitsi video call
dashboard.html          Dashboard
login.html              Login
student-register.html   Student registration
mentor-register.html    Mentor registration
verify.html             Verification page
```

JavaScript:

```text
frontend/app.js
frontend/app (1).js
```

`app.js` loads `app (1).js`, preserving the current project behavior.

## Run Flow

Use:

```powershell
npm.cmd start
```

Then open:

```text
http://localhost:3001
```

This keeps all previous features working because the frontend and API are served from the same server.
