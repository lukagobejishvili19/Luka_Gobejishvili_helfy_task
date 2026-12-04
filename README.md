# Task Manager App

A simple full-stack task management application built with React, Node.js and Express.js.

Users can create, view, edit, delete and complete tasks. Tasks can also be filtered by completion status and searched by title or description.

## Features

- Create new tasks with a title, description and priority
- View tasks in an animated infinite carousel
- Edit existing tasks
- Delete tasks with confirmation
- Mark tasks as completed or incomplete
- Filter tasks by All, Pending and Completed
- Search tasks by title or description
- Visual priority indicators (Low, Medium and High)

## Technologies Used

**Frontend**
- React
- JavaScript
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- CORS
- In-memory array for task storage

**Development Tools**
- npm
- concurrently

## Project Structure

```text
project/
├── backend/
│   ├── data/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── main-app-layout/
│   │   ├── services/
│   │   ├── styles/
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

Make sure Node.js and npm are installed.

### 1. Clone the repository

```bash
git clone https://github.com/lukagobejishvili19/Luka_Gobejishvili_helfy_task.git
cd Luka_Gobejishvili_helfy_task
```

### 2. Install dependencies

Run these commands from the project root:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Start the application

From the project root, run:

```bash
npm start
```

This starts both the backend and frontend simultaneously.

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`

Open the frontend URL displayed by Vite in your browser.

Press `Ctrl + C` to stop both servers.

## API Endpoints

Base URL: `http://localhost:4000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/:id/toggle` | Toggle task completion |

### Task Model

```json
{
  "id": 123456789,
  "title": "Example task",
  "description": "Task description",
  "completed": false,
  "createdAt": "2026-12-04T10:00:00.000Z",
  "priority": "medium"
}
```

## Design Decisions and Assumptions

- Tasks are stored in an in-memory array, as required by the assignment. Data resets when the backend server restarts.
- The frontend communicates with the backend through HTTP requests.
- Both applications can be started together using `concurrently` and a single npm command.
- The carousel is implemented using React and CSS without an external carousel library.
- The carousel starts moving automatically when there are at least 4 tasks. With fewer than 4 tasks, it displays them without animation to avoid an awkward or repetitive scrolling effect.
- Search and filtering are handled on the frontend.
- Task priorities are limited to low, medium and high.
- No authentication or database is included.

## Time Spent

- Backend development and API testing: 70 minutes
- Frontend development: 110 minutes
- Styling and carousel implementation: 40 minutes
- Testing and debugging: 15 minutes