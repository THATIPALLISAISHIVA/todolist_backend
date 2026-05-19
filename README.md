# Todo Application (Spring Boot + React)

A simple, clean task management application built with a **Spring Boot REST API** backend and a **Vite + React** frontend.

## Project Structure
- `/todoapp`: Spring Boot Maven application (exposes REST endpoints, communicates with MySQL).
- `/frontend`: React SPA application scaffolded with Vite.

## Prerequisites
- **Java**: JDK 21
- **Node.js**: Version 20.13+
- **MySQL Database**: A local instance running on port `3306` with a database named `todo-app` (configured with username `root` and password `saishiva12345`).

---

## Getting Started

### 1. Set Up the Database
Make sure MySQL is running and has a schema named `todo-app`. You can create it using:
```sql
CREATE DATABASE `todo-app`;
```

### 2. Run the Backend (Spring Boot)
Open a terminal in the `todoapp/` directory and run:
```bash
./mvnw spring-boot:run
```
The server will start at `http://localhost:8080`.

### 3. Run the Frontend (Vite + React)
Open a separate terminal in the `frontend/` directory and run:
```bash
npm install
npm run dev
```
Open `http://localhost:5173` (or the port specified by Vite) in your browser.

---

## REST API Endpoints

The backend exposes the following REST mappings under `/api/tasks`:

| Method | Endpoint | Description | Request Body | Response Status |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/tasks` | Get all tasks | *None* | `200 OK` |
| **POST** | `/api/tasks` | Create a new task | `{ "title": "Task title" }` | `201 Created` |
| **PUT** | `/api/tasks/{id}/toggle` | Toggle task completion | *None* | `200 OK` |
| **PUT** | `/api/tasks/{id}` | Update task title | `{ "title": "Updated title" }` | `200 OK` |
| **DELETE** | `/api/tasks/{id}` | Delete a task | *None* | `204 No Content` |


