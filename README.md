# Hostel Complaint Tracker

A MERN stack application for raising hostel complaints and tracking them until they are resolved.

## Features

- Raise complaints with a title, room number, category and description.
- Track complaint status: Open → In Progress → Resolved.
- Filter complaints by status and category.
- Delete complaints.
- Client-side and server-side validation.
- Clear error messages for invalid requests and server errors.

## Technologies and Architecture

- **Frontend:** React.js, Vite, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **API:** REST API

Architecture:

React Frontend → Express REST API → MongoDB Database

### Project Structure

```text
client/
  src/
    App.jsx
    ComplaintForm.jsx
    api.js

server/
  src/
    index.js
    routes.js
    validate.js
    Complaint.js
  test/
    validate.test.js

screenshots/
README.md
.gitignore
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/complaints` | List complaints |
| POST | `/api/complaints` | Create a complaint |
| PATCH | `/api/complaints/:id/status` | Update complaint status |
| DELETE | `/api/complaints/:id` | Delete a complaint |

The GET endpoint also supports filtering by status and category.

## Installation and Setup

### Prerequisites

- Node.js 22 or newer
- npm
- MongoDB local installation or MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/GV2023001026/hostel-complaint-tracker.git
cd hostel-complaint-tracker
```

### 2. Configure the backend

Navigate to the server folder:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Replace the MongoDB value with your own connection string. Do not upload this file or expose database credentials.

Start the backend:

```bash
npm start
```

The backend runs at `http://localhost:5000`.

### 3. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Testing

Run backend validation tests:

```bash
cd server
npm test
```

**Verified test result:**
- Total tests: 5
- Passed: 5
- Failed: 0

The tests cover valid complaints, empty input, invalid text and categories, client-supplied status handling, and status transitions.

### Manual Testing

- [x] Create a complaint
- [ ] Submit invalid input through the UI
- [x] Move a complaint through its status stages
- [x] Filter by status and category
- [x] Delete a complaint
- [ ] Stop the server and confirm the UI displays an error

## Screenshots

Application screenshots and development evidence are available in the `screenshots` folder.

The screenshots demonstrate:
- Application homepage
- Complaint creation
- Complaint status updates
- Resolved complaints
- Code0 review activities
- Backend test results

## Known Limitations

- No authentication or role-based access control.
- No pagination or search functionality.
- No automated API integration or frontend UI tests.
- The application currently supports basic complaint management workflows.

## Code0 Usage Experience

The Code0 (CodeZero) VS Code extension was used to review the existing project, understand its implementation, and identify possible improvements. The suggestions were independently checked, and no project files were modified by Code0 during these review activities.

### Activity 1: Backend and MongoDB Review

- **Task:** Asked Code0 to explain the MongoDB connection, backend architecture, complaint API routes, and possible improvements.
- **How Code0 helped:** Explained the Mongoose database connection, Express middleware, API routes, validation, and error handling.
- **Independent verification:** Reviewed the backend files and confirmed that the application successfully connected to MongoDB and started on port 5000.
- **Outcome:** Improved understanding of the backend architecture and identified possible improvements.

### Activity 2: Frontend and Backend Integration Review

- **Task:** Asked Code0 to review how the React frontend communicates with the Express backend.
- **How Code0 helped:** Explained the API wrapper, GET, POST, PATCH and DELETE operations, and frontend error handling.
- **Independent verification:** Manually tested complaint creation, status updates, filtering, and deletion through the application.
- **Outcome:** Understood the frontend-to-backend workflow and identified potential improvements.

### Activity 3: Backend Test Suite Review

- **Task:** Asked Code0 to explain the existing backend tests, identify missing test coverage, and suggest additional tests.
- **How Code0 helped:** Explained the five existing tests and suggested boundary-value, category, status-transition, and API-level tests.
- **Independent verification:** Ran `npm.cmd test` in the server folder and checked the terminal output.
- **Outcome:** All five existing tests passed successfully, with zero failures.

## Other AI Assistance

Claude was used during the initial code generation. Code0 was subsequently used for code review and understanding the implementation. The application workflows and backend tests were independently verified.