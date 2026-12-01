
# Student Registration System

## Project Overview
A web-based application developed to register students and manage their details using Next.js, FastAPI, and PostgreSQL.

## Technologies Used
- Frontend: Next.js
- Backend: FastAPI
- Database: PostgreSQL
- API Documentation: Swagger UI

## Features
- Student Registration Form
- Personal and Academic Information
- Form Validation
- Email and Mobile Number Duplicate Checking
- Registered Students List
- Total Registered Students Count
- Backend API Integration
- Swagger UI for API Testing

## Project Structure
- frontend - Next.js application
- backend - FastAPI application
- database - Database-related files

## How to Run the Project

### Backend Setup
1. Open the backend folder.
2. Activate the virtual environment:

```bash
.\venv\Scripts\Activate.ps1
```

3. Start the backend:

```bash
python -m uvicorn main:app --reload
```

Backend: http://127.0.0.1:8000

Swagger UI: http://127.0.0.1:8000/docs

### Frontend Setup
1. Open the frontend folder.
2. Install dependencies:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

Frontend: http://localhost:3000

Registered Students: http://localhost:3000/students
