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

### 1. Dashboard
![Dashboard](C:/Users/DEEPITA%20S%20V/Pictures/Screenshots/Screenshot%202026-12-17%20180435.png)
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
## Future Improvements

- User authentication and authorization.
- Pagination for large application lists.
- Deployment to a cloud hosting platform.

## Author

Deepita S V

GitHub: [Deepita27](https://github.com/Deepita27)