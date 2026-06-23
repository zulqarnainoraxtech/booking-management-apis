# Booking Management REST API

A production-ready, modular, and scalable **Booking Management REST API** built with Node.js, Express.js, TypeScript, PostgreSQL, Prisma ORM, and Zod.

## Tech Stack

- **Node.js**
- **Express.js** (Web framework)
- **TypeScript** (Strong typing)
- **PostgreSQL** (Database)
- **Prisma ORM** (Database client & migrations)
- **Zod** (Schema validation)

---

## Project Structure

This project follows a clean, feature-modular architecture:

```txt
src/
├── config/             # Configuration files (env validation, prisma client)
├── middlewares/        # Express global middlewares (error handler, validation)
├── modules/            # Domain modules containing features
│   ├── user/           # User module (route, controller, service, validation)
│   ├── service/        # Service module
│   ├── booking/        # Booking module
│   └── transaction/    # Transaction module
├── routes/             # Centralized routing registry
├── utils/              # Shared utility helpers (pagination, query builder, etc.)
├── app.ts              # Express application configuration
└── server.ts           # Server runner and connection bootstrap
```

---

## Setup Instructions

### 1. Clone & Install Dependencies

Ensure you have Node.js installed, then run:

```bash
npm install
```

### 2. Configure Environment Variables

Create or update the `.env` file in the root directory:

```env
PORT=5000
DATABASE_URL="postgresql://username:password@localhost:5432/booking_db?schema=public"
NODE_ENV="development"
```

### 3. Run Prisma Migrations

Run the following command to generate database tables:

```bash
npx prisma migrate dev --name init
```

This will automatically trigger `prisma client` generation.

### 4. Seed Mock Data

To seed the database with **5 users** and **10 services**, run:

```bash
npx prisma db seed
```

### 5. Start the Application

- **Development Mode** (with hot-reload):
  ```bash
  npm run dev
  ```
- **Production Build**:
  ```bash
  npm run build
  npm start
  ```

---

## API Endpoints

### 1. User APIs

| Method | Endpoint | Description | Features |
|---|---|---|---|
| **POST** | `/api/v1/users` | Create User | Schema validation |
| **GET** | `/api/v1/users` | Get All Users | Search (name/email), Sorting, Pagination |
| **GET** | `/api/v1/users/:id` | Get User by ID | - |
| **PATCH** | `/api/v1/users/:id` | Update User | Schema validation |
| **DELETE** | `/api/v1/users/:id` | Delete User | - |

#### Example: Create User Request
`POST /api/v1/users`
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com"
}
```

---

### 2. Service APIs

| Method | Endpoint | Description | Features |
|---|---|---|---|
| **POST** | `/api/v1/services` | Create Service | Schema validation |
| **GET** | `/api/v1/services` | Get All Services | Search (name), Sorting, Pagination, Price filters (`minPrice`, `maxPrice`) |
| **GET** | `/api/v1/services/:id` | Get Service by ID | - |
| **PATCH** | `/api/v1/services/:id` | Update Service | Schema validation |
| **DELETE** | `/api/v1/services/:id` | Delete Service | - |

#### Example: Price Filtering Query
`GET /api/v1/services?minPrice=20&maxPrice=80`

---

### 3. Booking APIs

| Method | Endpoint | Description | Features |
|---|---|---|---|
| **POST** | `/api/v1/bookings` | Create Booking | Atomically creates Booking & Transaction using `prisma.$transaction()` |
| **GET** | `/api/v1/bookings` | Get All Bookings | Filter (status, userId, serviceId), Sort by date, Pagination |
| **GET** | `/api/v1/bookings/:id` | Get Booking by ID | Includes User, Service, and Transaction relations |
| **PATCH** | `/api/v1/bookings/:id/status` | Update Booking Status | Zod validation |
| **PATCH** | `/api/v1/bookings/:id/cancel` | Cancel Booking | Prevents cancelling completed bookings |

#### Example: Create Booking Request
`POST /api/v1/bookings`
```json
{
  "userId": "b2fde120-1d89-4977-84bc-2db6080fa9ff",
  "serviceId": "c8aefde5-25e2-411a-8c76-f8fa25039fdd",
  "bookingDate": "2026-06-25T14:30:00Z"
}
```

---

### 4. Transaction APIs

| Method | Endpoint | Description | Features |
|---|---|---|---|
| **GET** | `/api/v1/transactions` | Get All Transactions | Filter (status), Pagination |
| **GET** | `/api/v1/transactions/:id` | Get Transaction by ID | Includes detailed Booking context |
| **PATCH** | `/api/v1/transactions/:id/status` | Update Status | Allowed status transition validation |
