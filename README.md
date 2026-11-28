# Student Registration System – Frontend

A web-based student registration application developed using **Next.js**, integrated with a **FastAPI backend** and **PostgreSQL database**.

## Project Overview

The application allows users to register students, validate their information, and view registered student records.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- FastAPI
- PostgreSQL
- Swagger UI

## Features

- Student Registration Form
- Personal and Academic Information
- Frontend Form Validation
- Backend Data Validation
- Email and Mobile Number Duplicate Checking
- State and City Selection
- Registered Students List
- Total Registered Students Count
- Backend API Integration
- Interactive API Documentation using Swagger UI

## Project Structure

```text
student-registration-frontend/
├── app/
│   ├── page.tsx
│   ├── student/
│   │   └── register/
│   │       └── page.tsx
│   └── students/
│       └── page.tsx
├── public/
├── package.json
├── package-lock.json
└── README.md
```

## How to Run the Project

### Prerequisites

- Node.js and npm
- Python
- PostgreSQL

### 1. Backend Setup

1. Open the backend folder.
2. Create and activate a Python virtual environment.
3. Install the required dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Configure the PostgreSQL database connection in the `.env` file.
5. Start the backend server:

   ```bash
   python -m uvicorn main:app --reload
   ```

Backend URL: `http://127.0.0.1:8000`

Swagger UI: `http://127.0.0.1:8000/docs`

### 2. Frontend Setup

1. Open the frontend folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the frontend root directory and configure the backend API URL:

   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
   ```

4. Start the frontend development server:

   ```bash
   npm run dev
   ```

Frontend URL: `http://localhost:3000`

Student Registration: `http://localhost:3000/student/register`

Registered Students: `http://localhost:3000/students`

## API Integration

The frontend communicates with the FastAPI backend using the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve registered students |

## Author

Sherlin S R
