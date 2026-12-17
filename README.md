# CareerTrack – Job Application Tracking System

CareerTrack is a MERN stack web application that helps users organize and track their job applications in one place.

## Features

- Dashboard with application statistics.
- Add, view, edit, and delete job applications.
- Track application statuses: Applied, Interview, Selected, and Rejected.
- Search applications by company or job role.
- Filter applications by status.
- Sort applications by date or company.
- Form validation and error handling.
- MongoDB database integration.

## Tech Stack

**Frontend:** React, Vite, Axios, React Router, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

## Project Structure

```text
CAREERTRACK/
├── client/       # React frontend
├── server/       # Express backend
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Community Server

### 1. Clone the repository

```bash
git clone https://github.com/Deepita27/CAREERTRACK.git
cd CAREERTRACK
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/applications/stats` | Get dashboard statistics |
## Testing

The application was manually tested for the following functionality:

- Creating a job application.
- Viewing all applications.
- Updating application details and status.
- Deleting applications.
- Searching by company name.
- Filtering by application status.
- Sorting applications by company name and date.
- Displaying dashboard statistics.
- Rejecting submissions with missing required fields.
- Rejecting invalid application statuses through backend validation.
- Handling malformed application IDs with appropriate error responses.
## Screenshots

The following screenshots demonstrate the main features of CareerTrack.


## Screenshots

The following screenshots demonstrate the main features of CareerTrack.

### 1. Dashboard
![Dashboard](screenshots/Screenshot%202026-12-17%20180435.png)

### 2. My Applications
![My Applications](screenshots/Screenshot%202026-12-17%20180453.png)

### 3. Add Application
![Add Application](screenshots/Screenshot%202026-12-17%20180516.png)

### 4. Edit Application
![Edit Application](screenshots/Screenshot%202026-12-17%20180540.png)

### 5. Form Validation
![Form Validation](screenshots/Screenshot%202026-12-17%20180616.png)

## AI-Assisted Development (Code0)

Code0 AI was used as a code-review assistant during the development of CareerTrack. Suggestions were reviewed, independently evaluated, and selectively implemented and tested.

### Activity 1: Backend Controller Review
- **File:** `server/controllers/applicationController.js`
- **Task:** Review input validation, error handling, database operations, code quality, and security.
- **Outcome:** Identified improvements to validation and error handling. Reviewed the suggestions against existing Mongoose validation and API behaviour.

### Activity 2: Frontend Applications Review
- **File:** `client/src/pages/Applications.jsx`
- **Task:** Review search, filtering, sorting, API requests, deletion, and UI states.
- **Outcome:** Improved deletion handling with a loading state, added debounced search, and improved API error messages.
- **Verification:** Tested search, filtering, sorting, editing, and deletion.

### Activity 3: Backend Validation Review
- **File:** `server/middleware/applicationValidation.js`
- **Task:** Review field validation, data types, date validation, status handling, and error responses.
- **Outcome:** Added explicit string validation for company and role, date validation, and trimming for text fields.
- **Verification:** Tested invalid company input, invalid date, invalid status, and successful application creation.

### Reflection
Code0 was used to identify potential issues and suggest improvements. The suggestions were evaluated before implementation. Changes were made and tested independently to understand their impact on the application.

## Future Improvements

- User authentication and authorization.
- Pagination for large application lists.
- Deployment to a cloud hosting platform.

## Author

Deepita S V

GitHub: [Deepita27](https://github.com/Deepita27)