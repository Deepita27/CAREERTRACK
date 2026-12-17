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

## Future Improvements

- User authentication and authorization.
- Pagination for large application lists.
- Deployment to a cloud hosting platform.

## Author

Deepita S V

GitHub: [Deepita27](https://github.com/Deepita27)