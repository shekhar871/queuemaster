# QueueMaster

QueueMaster is a simple customer queue management web application for small businesses such as barbers, clinics, banks, passport offices, and restaurants. A business owner can add customers to a queue, mark them as being served, complete their service, remove them, and view the current active queue.

## Tech Stack

- Frontend: React with Vite, functional components, and hooks
- Backend: Node.js with Express
- Storage: In-memory JavaScript arrays
- Containerization: Docker with separate frontend and backend containers managed by Docker Compose

## Prerequisites

- Docker
- Docker Compose

## Environment Variables

Backend:

- `PORT`: backend server port. Defaults to `5000`.
- `FRONTEND_ORIGIN`: allowed CORS origin. Defaults to `http://localhost:3000`.

Frontend:

- `VITE_API_URL`: backend API base URL used at build time. Defaults to `http://localhost:5000` in Docker Compose.

## Build and Run the Backend Container

From the project root:

```bash
cd backend
docker build -t queuemaster-backend .
docker run --rm -p 5000:5000 -e PORT=5000 -e FRONTEND_ORIGIN=http://localhost:3000 queuemaster-backend
```

Verify the backend:

```bash
curl http://localhost:5000/api/customers
```

Expected response:

```json
{ "customers": [] }
```

## Build and Run the Frontend Container

In a separate terminal, from the project root:

```bash
cd frontend
docker build --build-arg VITE_API_URL=http://localhost:5000 -t queuemaster-frontend .
docker run --rm -p 3000:3000 queuemaster-frontend
```

Open the frontend at:

```text
http://localhost:3000
```

## Run Everything with Docker Compose

From the project root:

```bash
docker-compose up --build
```

If your system uses the newer Docker Compose plugin, this equivalent command also works:

```bash
docker compose up --build
```

## URLs and Endpoints

- Frontend: `http://localhost:3000`
- Backend queue endpoint: `http://localhost:5000/api/customers`
- Backend health endpoint: `http://localhost:5000/health`

API endpoints:

- `POST /api/customers` with body `{ "name": "Customer Name" }`
- `GET /api/customers`
- `PATCH /api/customers/:id/serve`
- `PATCH /api/customers/:id/complete`
- `DELETE /api/customers/:id`

## Assumptions

- Duplicate customer names are allowed because each customer receives a unique generated id.
- Completed customers are removed from the main active queue and stored separately in memory. They are not returned by `GET /api/customers`, keeping the main queue focused on active work.
- Queue order is strictly FIFO by `createdAt`. Waiting customers are shown before customers marked as being served.
- If the queue is empty, the frontend shows a friendly "No customers waiting" message.
- In-memory storage is reset whenever the backend container restarts.

## If I Had Another 3 Hours

- Add persistent database storage.
- Add authentication for business owners.
- Add automated tests for backend endpoints and key frontend flows.
- Add notifications or estimated wait times.
- Improve the UI with filters, search, and a recently completed section.

## Compromises Made Due to 1-Hour Time Constraint

- Used in-memory arrays instead of a database.
- Kept the UI simple and focused on core queue actions.
- Did not add authentication or multi-business tenant support.
- Did not include a formal test suite.
- Completed customers are tracked internally but not exposed in a separate UI section.
