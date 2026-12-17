
# CareerTrack – Job Application Tracking System

CareerTrack is a MERN stack web application that helps users
manage and track their job applications in one place.

## Features

- Add new job applications
- View all applications
- Edit application details
- Delete applications
- Search by company or job role
- Filter applications by status
- Sort applications
- Dashboard with application statistics
- Form validation and error handling

## Tech Stack

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – Runtime environment
- Mongoose – MongoDB object modelling
- Axios – API communication
- React Router – Frontend routing

## Project Structure

- client – React frontend
- server – Express backend

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CAREERTRACK
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careertrack
```

### 5. Start the backend

```bash
cd server
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open http://localhost:5173 in your browser.

## Future Improvements

- User authentication
- Deployment
- Application reminders
