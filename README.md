# Mentor Connect

Mentor Connect is a role-separated live mentorship platform built for hackathon demos. It supports mentor verification, student request approval, shared video-call links, and post-session feedback.

## Live Demo

GitHub Pages:

```text
https://aparnatiwari144-lgtm.github.io/quantcraft/
```

The hosted GitHub Pages demo shows the frontend experience. For the full live-meet API flow, run the Node server locally using the steps below.

## Features

- Separate student and mentor login/register journeys
- Verified mentor onboarding flow
- Mentor-hosted live session creation
- Student request-to-join gate
- Mentor approval before joining
- Jitsi-powered browser video calls
- Student feedback and rating after every session
- Mobile-friendly dark hackathon landing page

## Run Locally

```powershell
npm.cmd install
npm.cmd start
```

Open:

```text
http://localhost:3001
```

Mentor pages:

```text
http://localhost:3001/mentor-login.html
http://localhost:3001/mentor-board.html
```

Student pages:

```text
http://localhost:3001/student-login.html
http://localhost:3001/student-board.html
```

For a two-laptop demo, start the server on the mentor laptop and share the WiFi URL printed in the terminal, for example:

```text
http://YOUR-MENTOR-LAPTOP-IP:3001/student-login.html
```

## Demo Flow

1. Mentor logs in or registers.
2. Mentor completes verification.
3. Mentor creates a meet from the mentor board.
4. Student opens the generated student join page.
5. Student requests access.
6. Mentor approves the request.
7. Student joins the video call.
8. Student ends the call and submits feedback.

## Project Structure

```text
backend/
  server.js
  data/meets.json
frontend/
  index.html
  mentor-board.html
  student-board.html
  video-call.html
  app.js
  styles.css
docs/
  PROJECT_STRUCTURE.md
index.html
package.json
```

## Important

Do not use Live Server on port `5500` or `5501` for backend features. Pages like `mentor-board.html`, `host-meet.html`, and `student-board.html` need the API routes from `backend/server.js`, so run the project with:

```powershell
npm.cmd start
```
