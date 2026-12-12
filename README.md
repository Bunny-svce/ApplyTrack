# ApplyTrack — Smart Job Application Tracker

ApplyTrack is a full-stack MERN application that helps job seekers organize applications, track hiring stages, and understand their job-search progress.

## Features
- JWT-based registration and login with bcrypt password hashing
- Protected dashboard and application routes
- Create, view, edit and delete job applications
- Track statuses: Applied, Assessment, Interview, Offer, Rejected
- Search by company or role; filter by status
- Dashboard statistics and status breakdown
- Input validation, centralized API error handling and per-user data isolation
- Responsive dark dashboard

## Technology
- MongoDB Atlas, Mongoose
- Node.js, Express
- React, Vite, React Router
- Axios, JWT, bcryptjs
- Plain CSS (responsive dark theme)

## Architecture
`React (client) → Axios → Express REST API → JWT middleware/controllers → Mongoose → MongoDB Atlas`

### Main API routes
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user |
| GET | `/api/applications` | List own applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/:id` | Get one application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/health` | API health check |

## Prerequisites
- Node.js 20.19+ (or a current supported LTS release)
- npm
- MongoDB Atlas account
- VS Code

## MongoDB Atlas setup
1. Sign in at https://www.mongodb.com/atlas and create a free shared cluster.
2. In **Database Access**, create a database user and password.
3. In **Network Access**, add your current IP address. For temporary local testing, `0.0.0.0/0` allows connections from anywhere; avoid this for production and use a restricted IP list.
4. Select **Connect → Drivers → Node.js** and copy the connection string.
5. Replace `<db_password>` with the database user's password (URL-encode special characters) and use the database name `applytrack`, for example:
   `mongodb+srv://USER:PASSWORD@cluster.example.mongodb.net/applytrack?retryWrites=true&w=majority`

## Installation
Open a terminal in the project root:

### 1. Configure the backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set:
```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER/applytrack?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
Generate a secret locally with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 2. Configure the frontend
Open a second terminal from the project root:
```bash
cd client
npm install
```
Copy `client/.env.example` to `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the application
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
**Important:** Complete these activities yourself in VS Code using the Code0 extension. Do not claim an activity was performed until you have actually used Code0 and checked the result. Record the real prompts, changes and verification below.

| Activity | Suggested Code0 task | Independent verification | Outcome to record |
|---|---|---|---|
| 1. Understand architecture | Ask Code0 to explain the client/server folders and request flow. | Trace a login request from `Login.jsx` through `authRoutes.js` and `authController.js`. | Add your actual notes here. |
| 2. Build UI component | Ask Code0 to help improve the application form validation and accessible labels. | Submit empty/invalid fields and confirm browser and API validation. | Add your actual notes here. |
| 3. API and database | Ask Code0 to review the Mongoose Application model and CRUD controller. | Create and update a record; verify it persists in Atlas and belongs to the signed-in user. | Add your actual notes here. |
| 4. Debugging | Ask Code0 to diagnose an error you encounter while running the app. | Reproduce before/after and inspect terminal/network responses. | Add your actual notes here. |
| 5. Testing/refactoring | Ask Code0 to suggest edge cases for the application API tests. | Run `npm test`; inspect assertions and manually test one additional edge case. | Add your actual notes here. |

## Screenshots / demo
After running the app, capture:
- `screenshots/dashboard.png`
- `screenshots/applications.png`
- `screenshots/application-form.png`
- `screenshots/login.png`

Add the images to this repository and optionally include a short screen recording link here. Do not add fake or placeholder screenshots.

## Known limitations
- This starter project does not include email verification, password reset, file uploads, or third-party job-board integrations.
- JWT is stored in local storage for simplicity in this assessment project. For production, consider secure, HTTP-only cookies, CSRF protection, rate limiting, HTTPS, and stronger operational controls.
- Analytics are based on the signed-in user's currently stored applications.
- Deployment is not configured; deploy the API and frontend separately and set production environment variables before sharing a live demo.

## GitHub submission
Create a **public** repository named `applytrack-mern`, then:
```bash
git init
git add .
git commit -m "Build ApplyTrack MERN application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/applytrack-mern.git
git push -u origin main
```
Never commit `.env` files or database credentials. Add the actual GitHub and demo URLs to your submission after publishing and deploying.
