# PetLover — IoT Smart Pet Monitoring System

> **Healthier Pets • Happier Lives**

A full-stack IoT web application for monitoring pet health, activity, behaviour, food, water, and controlling a smart Pet Center — all from one dashboard.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4, Recharts, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Real-time | Socket.IO (dashboard updates) |
| IoT | MQTT (collar ↔ backend ↔ ESP32) |
| Auth | JWT + bcryptjs |

---

## Project Structure

```
PetLovers/
├── src/                  ← React frontend
│   ├── pages/            ← All pages (Dashboard, Health, Activity…)
│   ├── components/       ← Reusable UI components
│   ├── context/          ← AuthContext, PetContext, ThemeContext
│   ├── hooks/            ← useSocket, useRealtime
│   ├── layouts/          ← DashboardLayout, AuthLayout
│   ├── services/         ← Axios API instance
│   └── utils/            ← mockData.js, helpers.js
│
└── backend/
    └── src/
        ├── models/       ← Mongoose schemas
        ├── controllers/  ← Route handlers
        ├── routes/       ← Express routers
        ├── middleware/   ← JWT auth, error handler
        ├── services/     ← MQTT service, notifications
        ├── config/       ← MongoDB connection
        ├── app.js        ← Express app
        └── server.js     ← HTTP + Socket.IO + MQTT boot
```

---

## Running the Frontend (Demo Mode)

The frontend works fully with mock data — no backend required.

```bash
cd PetLovers
npm install
npm run dev
```

Open: http://localhost:5173

**Demo login:** any email + any password

**Demo collar IDs to register a new pet:**
- `PL-DOG-5C44A2`
- `PL-CAT-9E12B7`
- `PL-DOG-2F88C3`

---

## Running the Backend

### 1. Setup environment

```bash
cd PetLovers/backend
copy .env.example .env
```

Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/petlover
JWT_SECRET=your_secret_key_minimum_32_chars
MQTT_BROKER_URL=mqtt://localhost:1883
CLIENT_URL=http://localhost:5173
```

### 2. Install and start

```bash
npm install
npm run dev
```

Backend runs on: http://localhost:5000

---

## MQTT Architecture

```
Smart Collar (ESP32)
    ↓ publishes
petlover/{petId}/health   ← health readings every 5s
    ↓
Node.js MQTT Service
    ↓ saves to MongoDB
    ↓ emits via Socket.IO
React Dashboard           ← updates in real-time
```

**Pet Center control:**
```
React Dashboard
    ↓ POST /api/pets/:id/center/food
Node.js
    ↓ publishes
petlover/{petId}/center/food
    ↓
ESP32 Pet Center → Servo motor → Food dispensed
    ↓ publishes ACK
petlover/{petId}/center/ack
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register owner |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Current user |
| GET/POST | /api/pets | List / create pets |
| GET/PUT/DELETE | /api/pets/:id | Single pet |
| GET | /api/pets/:id/health | Health history |
| GET | /api/pets/:id/activity | Activity logs |
| GET/POST | /api/pets/:id/food | Food logs |
| GET/POST | /api/pets/:id/water | Water logs |
| POST | /api/pets/:id/center/food | Dispense food |
| POST | /api/pets/:id/center/water | Dispense water |
| GET | /api/pets/:id/alerts | Alerts |
| PUT | /api/alerts/:id/read | Mark alert read |

---

## Features

- Live health monitoring (heart rate, temperature, steps, sleep)
- Real-time charts with Recharts
- Activity & behaviour timeline
- Food and water tracking with progress rings
- Remote Pet Center control (food/water dispensing)
- Scheduled feeding
- Alert system with severity levels
- Dark / light mode
- Multiple pets per owner
- Responsive (desktop, tablet, mobile)
- JWT authentication
- MQTT + Socket.IO real-time pipeline

---

## Health Disclaimer

PetLover is a **monitoring system**. All readings and alerts are for informational purposes only and are **not veterinary diagnoses**. Consult a qualified veterinarian for medical concerns.
