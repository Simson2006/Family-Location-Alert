# Family Location Alert

A full-stack family location-sharing platform that enables users to manage and access family location information through a web application, with a planned Android companion app for live location updates and push notifications.

## Tech Stack

- **Frontend:** React.js, Vite
- **Backend:** Node.js, Express.js
- **Database:** TiDB Cloud (MySQL)
- **Authentication:** Express Session, bcrypt
- **Deployment:** Vercel

## Architecture

```text
React Web Application
         |
         v
Node.js + Express REST API
         |
         v
      TiDB Cloud
```

## Features

- User authentication and session management.
- Secure password hashing with bcrypt.
- RESTful API for location management.
- Persistent session storage.
- Input validation and centralized error handling.
- Cloud database integration.

## Project Structure

```text
Family-Location-Alert/
├── Application/       # React frontend
├── Node-services/     # Node.js backend
└── README.md
```

## Local Setup

**1. Clone the repository**

```bash
git clone https://github.com/Simson2006/Family-Location-Alert.git
cd Family-Location-Alert
```

**2. Backend**

```bash
cd Node-services
npm install
npm run dev
```

Configure the backend `.env` with your database credentials, `SESSION_SECRET`, and `FRONTEND_URL`.

**3. Frontend**

```bash
cd Application
npm install
npm run dev
```

Configure `VITE_API_URL` to point to your backend API.

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Vercel |
| Database | TiDB Cloud |

## Future Development – Android App

A companion Android application is planned with:

- Real-time latitude and longitude retrieval.
- Background location updates with user permission.
- Secure location sharing with the backend.
- Firebase Cloud Messaging (FCM) for push notifications.
- Integration with the React web application.

**Planned technologies:** Kotlin, Android SDK, Fused Location Provider and Firebase Cloud Messaging.

## Author

**Simson Anto Rai**

B.Tech – Artificial Intelligence and Data Science

[GitHub](https://github.com/Simson2006)

---

*Developed as a full-stack project with plans for Android-based live location sharing and notification support.*
