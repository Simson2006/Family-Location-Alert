# Family Location Alert - Frontend

React + Vite frontend with mock login, a dashboard, and location management through a REST API.

## Setup

    npm install
    npm run dev

Open http://localhost:5173

Demo login: admin@family.com / password123

## Environment

Edit `.env`:

    VITE_API_URL=http://localhost:5000/api

Restart `npm run dev` after changing this file.

## Expected backend endpoints

| Method | Endpoint          | Purpose               |
|--------|-------------------|-----------------------|
| GET    | /locations        | List all locations    |
| POST   | /locations        | Add a location        |
| PUT    | /locations/:id    | Update a location     |
| DELETE | /locations/:id    | Delete a location     |

Each location: `{ id, name, latitude, longitude }`. The app also accepts `_id` (MongoDB style).

## Build for production

    npm run build
    npm run preview
