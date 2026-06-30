# Task Manager

A Full Stack Task Manager application built using React, Django REST Framework, PostgreSQL, and JWT Authentication.

## Features

- User Registration
- User Login
- JWT Authentication
- Create Task
- View Tasks
- Edit Task
- Delete Task
- Mark Task as Completed
- Filter Tasks (All, Completed, Pending)

## Technologies Used

### Frontend
- React
- Vite
- Axios
- React Router

### Backend
- Django
- Django REST Framework
- PostgreSQL
- Simple JWT

## Project Structure

```
TaskManager/
│
├── backend/
├── frontend/
├── screenshots/
└── README.md
```

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

## API Endpoints

### Register
POST /api/register/

### Login
POST /api/login/

### Tasks
GET /api/tasks/

POST /api/tasks/

PUT /api/tasks/<id>/

DELETE /api/tasks/<id>/

## Database

This project uses PostgreSQL.

Create a PostgreSQL database named:

taskmanager_db

Update the database credentials in `backend/myproject/settings.py` before running the project.

## Screenshots

Add screenshots of:

- Login Page
- Register Page
- Dashboard
