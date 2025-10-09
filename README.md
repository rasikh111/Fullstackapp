## Docker: Build and Run the Backend

This repository contains a Node.js/Express backend in `backend`. Below are step-by-step instructions to containerize it with Docker and run it locally.

### Prerequisites
- **Docker** 20+ installed
- Optional: **Docker Compose** v2

### 1) Configure environment variables
Copy the example env file and edit values as needed:

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your DB credentials and allowed origin
```

The server reads variables at runtime (via `backend/config.js`):
- `PORT` (default: 5000)
- `DB_HOST`, `DB_PORT` (default: 3306), `DB_USER`, `DB_PASS`, `DB_NAME`
- `CORS_ORIGIN` (e.g., `http://localhost:5173` or comma-separated list; `*` to allow all)

### 2) Build the Docker image
From the repo root:

```bash
docker build -t sample-backend:latest backend
```

### 3) Run the container
Pick one of the options below.

- Option A: Use the env file
```bash
docker run --name sample-backend \
  --env-file backend/.env \
  -p 5000:5000 \
  sample-backend:latest
```

- Option B: Pass env vars inline
```bash
docker run --name sample-backend \
  -e PORT=5000 \
  -e DB_HOST=your-rds-endpoint.rds.amazonaws.com \
  -e DB_PORT=3306 \
  -e DB_USER=admin \
  -e DB_PASS=yourpassword \
  -e DB_NAME=sampledb \
  -e CORS_ORIGIN=http://localhost:5173 \
  -p 5000:5000 \
  sample-backend:latest
```

The backend will be available at `http://localhost:5000` and exposes:
- `GET /api/users`
- `POST /api/users` (JSON body: `{ name, email }`)
- `GET /api/health`

### 4) Logs, stop, and cleanup
```bash
# Follow logs
docker logs -f sample-backend

# Stop and remove the container
docker rm -f sample-backend
```

### Optional: Run with Docker Compose (backend + MySQL)
Create a `docker-compose.yml` in the repo root with the following content:

```yaml
version: "3.9"
services:
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: sampledb
      MYSQL_USER: admin
      MYSQL_PASSWORD: yourpassword
    ports:
      - "3306:3306"
    volumes:
      - db_data:/var/lib/mysql

  backend:
    build: ./backend
    environment:
      PORT: "5000"
      DB_HOST: db
      DB_PORT: "3306"
      DB_USER: admin
      DB_PASS: yourpassword
      DB_NAME: sampledb
      CORS_ORIGIN: http://localhost:5173
    ports:
      - "5000:5000"
    depends_on:
      - db

volumes:
  db_data:
```

Then run:
```bash
docker compose up --build
```

The backend will wait for the database to accept connections; the first startup of MySQL can take a short while while it initializes. Adjust credentials and ports as needed.
