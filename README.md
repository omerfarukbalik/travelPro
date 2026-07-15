# TravelPro4 🚌

A full-stack travel management system for bus agencies — manage buses, passengers, and bookings, and export each list as a printable PDF report.

**Stack:** React (Vite) frontend · Spring Boot REST API · MySQL · JasperReports PDF generation

## Overview

TravelPro4 models a simple bus travel operation:

- **Buses** belong to an agency and run a route (origin → destination).
- **Passengers** have contact details and a photo.
- **Bookings** (travel) link a passenger to a bus on a given date, time, and seat.

The frontend is a single-page React app for CRUD management of all three entities, plus a reports page for generating PDFs. The backend exposes a REST API and renders PDF reports server-side with JasperReports.

## Features

- Full CRUD for buses, passengers, and bookings
- Relational data model (a bus has many bookings, a passenger has many bookings)
- One-click PDF export for each entity list (passenger contacts, bus routes, booking manifests)
- Centralized exception handling with consistent JSON error responses
- Form validation via `react-hook-form`

## Tech Stack

| Layer      | Technology                                                        |
|------------|---------------------------------------------------------------------|
| Frontend   | React 19, Vite, React Bootstrap, React Hook Form, Axios             |
| Backend    | Spring Boot 3.2 (Java 21), Spring Data JPA, Lombok                  |
| Database   | MySQL                                                                |
| Reporting  | JasperReports                                                       |
| Build      | Gradle (backend), npm/Vite (frontend)                               |

## Project Structure

```
travelPro4/
├── backend/                # Spring Boot REST API
│   └── src/main/java/com/sau/backend/
│       ├── controller/     # REST endpoints (bus, passenger, travel)
│       ├── service/        # Business logic
│       ├── repository/     # Spring Data JPA repositories
│       ├── model/          # JPA entities
│       ├── dtos/           # Data transfer objects
│       ├── exception/      # Global exception handling
│       └── resources/reports/  # JasperReports (.jrxml) templates
└── frontend/                # React + Vite SPA
    └── src/
        ├── components/     # Home, Bus, Passenger, Travel, Pdf, About
        └── App.jsx
```

## Getting Started

### Prerequisites

- Java 21+ (JDK)
- Node.js and npm
- MySQL

### Backend

1. Copy the example config and fill in your local MySQL credentials:

   ```powershell
   Copy-Item backend\src\main\resources\application.properties.example backend\src\main\resources\application.properties
   ```

2. Create a MySQL database named `travelpro` (tables are created automatically via `spring.jpa.hibernate.ddl-auto=update`).

3. Start the API:

   ```powershell
   cd backend
   .\gradlew.bat bootRun
   ```

   The backend runs on `http://localhost:8080`.

### Frontend

1. Install dependencies:

   ```powershell
   cd frontend
   npm install --legacy-peer-deps
   ```

2. Start the dev server:

   ```powershell
   npm run dev
   ```

   The frontend runs on `http://localhost:5173` and proxies `/api` requests to the backend in development.

## API Reference

Each entity (`bus`, `passenger`, `travel`) exposes the same REST shape:

| Method | Endpoint            | Description                     |
|--------|----------------------|----------------------------------|
| GET    | `/{entity}/all`      | List all records                 |
| GET    | `/{entity}/get/{id}` | Get a single record by ID        |
| POST   | `/{entity}/add`      | Create a record                  |
| PUT    | `/{entity}/update/{id}` | Update a record               |
| DELETE | `/{entity}/delete/{id}` | Delete a record               |
| GET    | `/{entity}/pdf`      | Download the list as a PDF report |

Example: `GET /passenger/all`, `POST /bus/add`, `GET /travel/pdf`.

## Testing

```powershell
# Backend
cd backend
.\gradlew.bat test

# Frontend
cd frontend
npm run lint
npm run build
```

## Team

Built as a group project by Nurgul Dincer, Aysem Aksit, Elif Yirtici, and Omer Faruk Balik.
