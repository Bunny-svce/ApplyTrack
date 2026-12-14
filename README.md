# ApplyTrack — Smart Job Application Tracker

ApplyTrack is a full-stack MERN application that helps job seekers organize applications, track hiring stages, and understand their job-search progress.

## Features

* JWT-based registration and login with bcrypt password hashing
* Protected dashboard and application routes
* Create, view, edit and delete job applications
* Track statuses: Applied, Assessment, Interview, Offer, Rejected
* Search by company or role; filter by status
* Dashboard statistics and status breakdown
* Input validation, centralized API error handling and per-user data isolation
* Responsive dark dashboard

## Technology

* MongoDB Atlas, Mongoose
* Node.js, Express
* React, Vite, React Router
* Axios, JWT, bcryptjs
* Plain CSS (responsive dark theme)

## Architecture

`React (client) → Axios → Express REST API → JWT middleware/controllers → Mongoose → MongoDB Atlas`

### Main API routes

|Method|Endpoint|Purpose|
|-|-|-|
|POST|`/api/auth/register`|Create account|
|POST|`/api/auth/login`|Sign in|
|GET|`/api/auth/me`|Current user|
|GET|`/api/applications`|List own applications|
|POST|`/api/applications`|Create application|
|GET|`/api/applications/:id`|Get one application|
|PUT|`/api/applications/:id`|Update application|
|DELETE|`/api/applications/:id`|Delete application|
|GET|`/api/health`|API health check|

## Prerequisites

* Node.js 20.19+ (or a current supported LTS release)
* npm
* MongoDB Atlas account
* VS Code

## MongoDB Atlas setup

1. Sign in at https://www.mongodb.com/atlas and create a free shared cluster.
2. In **Database Access**, create a database user and password.
3. In **Network Access**, add your current IP address. For temporary local testing, `0.0.0.0/0` allows connections from anywhere; avoid this for production and use a restricted IP list.
4. Select **Connect → Drivers → Node.js** and copy the connection string.
5. Replace `<db\\\_password>` with the database user's password (URL-encode special characters) and use the database name `applytrack`, for example:
`mongodb+srv://USER:PASSWORD@cluster.example.mongodb.net/applytrack?retryWrites=true\\\&w=majority`

## Installation

Open a terminal in the project root:

### 1\. Configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and set:

```env
PORT=5000
MONGODB\\\_URI=mongodb+srv://YOUR\\\_USER:YOUR\\\_PASSWORD@YOUR\\\_CLUSTER/applytrack?retryWrites=true\\\&w=majority
JWT\\\_SECRET=replace\\\_with\\\_a\\\_long\\\_random\\\_secret
CLIENT\\\_URL=http://localhost:5173
NODE\\\_ENV=development
```

Generate a secret locally with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 2\. Configure the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
```

Copy `client/.env.example` to `client/.env`:

```env
VITE\\\_API\\\_URL=http://localhost:5000/api
```

### 3\. Run the application

Terminal 1:

```bash
cd server
npm run dev
```

Terminal 2:

```bash
cd client
npm run dev
```

Open http://localhost:5173.

## Basic workflow

1. Register a new account.
2. Sign in and open the dashboard.
3. Select **Add application** and enter company, role, status and optional details.
4. Search or filter your applications.
5. Edit an application to move it through the hiring pipeline, or delete it when no longer needed.

## Testing and verification

Backend tests use Node's built-in test runner and an isolated in-memory MongoDB instance:

```bash
cd server
npm test
```

The tests cover health, authentication, protected access and application CRUD. They require dependency installation and do not connect to your Atlas database. For a manual smoke test, register, create an application, update its status, filter the list, delete it, then sign out and sign in again.

## Code0 AI development activity log

|      **Activity performed using Code0**|         **What I checked independently**|                   **Outcome**|
|-|-|-|
|1. **Project structure and architecture review:** Asked Code0 to inspect the frontend, backend, MongoDB models, authentication flow, and API integration without modifying files.|Reviewed the reported frontend and backend file structure and how the components communicate.|Understood the overall MERN architecture and the responsibilities of important files.|
|2. **Authentication and security review:** Used Code0 to examine JWT authentication, bcrypt password hashing, protected routes, and user-specific application access.|Reviewed the authentication flow and backend route implementation.|Identified security considerations, including token storage and authentication error handling.|
|3. **Frontend and backend verification:** Used Code0 to attempt a frontend build and API verification.|Independently ran the frontend production build and backend tests in the correct project folder.|The Code0 verification attempt encountered environment/configuration errors. I subsequently verified that the frontend build succeeded and all 3 backend tests passed.|



## Screenshots / demo

After running the app, capture:

* `screenshots/dashboard.png`
* `screenshots/applications.png`
* `screenshots/application-form.png`
* `screenshots/login.png`

\## Screenshots



\### Dashboard

!\[Dashboard](screenshots/dashboard.png)



\### Applications

!\[Applications](screenshots/applications.png)



\### Add Application

!\[Add Application](screenshots/application-form.png)



\### Login

!\[Login](screenshots/login.png)

## Known limitations

* This starter project does not include email verification, password reset, file uploads, or third-party job-board integrations.
* JWT is stored in local storage for simplicity in this assessment project. For production, consider secure, HTTP-only cookies, CSRF protection, rate limiting, HTTPS, and stronger operational controls.
* Analytics are based on the signed-in user's currently stored applications.
* Deployment is not configured; deploy the API and frontend separately and set production environment variables before sharing a live demo.

## GitHub submission

\## GitHub Repository



Public repository: https://github.com/Bunny-svce/ApplyTrack

