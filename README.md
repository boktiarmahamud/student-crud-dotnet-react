# Student CRUD (.NET + React)

A full-stack student management app. You can add, view, edit and delete student records.

## Tech Stack

- **Backend:** ASP.NET Core Web API, Entity Framework Core, SQL Server (LocalDB)
- **Frontend:** React, Vite, Redux Toolkit, Axios

## Features

- Create, read, update and delete students
- Server-side and form validation
- Loading and error messages
- Service layer and DTOs

## Project Structure

```
StudentAPI/        Controllers, Services, DTOs, Models, Data, Migrations
StudentFrontend/   src/api, src/app, src/features/students
```

## Getting Started

### Prerequisites

- .NET 10 SDK
- Node.js 20.19+ or 22.12+
- SQL Server LocalDB

### Backend

```bash
cd StudentAPI
dotnet tool install --global dotnet-ef   # skip if already installed
dotnet ef database update
dotnet run --launch-profile http
```

The API runs at `http://localhost:5120`.

### Frontend

Create `StudentFrontend/.env`:

```
VITE_API_URL=/api
```

Then, in a second terminal:

```bash
cd StudentFrontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

| Method | Endpoint             | Description      |
|--------|----------------------|------------------|
| GET    | `/api/Students`      | List students    |
| GET    | `/api/Students/{id}` | Get one student  |
| POST   | `/api/Students`      | Add a student    |
| PUT    | `/api/Students/{id}` | Update a student |
| DELETE | `/api/Students/{id}` | Delete a student |
