# Products CRUD POC

Full-stack CRUD proof-of-concept: React (Vite + TypeScript) frontend, Spring Boot backend, MongoDB, Prometheus, and Grafana, all run via Docker.

## Quick start (Docker)

1. Ensure **Docker Desktop** (or Docker Engine + Compose) is running.
2. From the project root:

   ```bash
   docker-compose up --build
   ```

3. Open:
   - **UI**: http://localhost:3000
   - **API**: http://localhost:8080/api/products
   - **Prometheus**: http://localhost:9090
   - **Grafana**: http://localhost:3001 (login: `admin` / `admin`)

4. In Grafana, go to **Dashboards** and open **Products Backend** to see request count, latency, products-created, and **request count by user** (login activity).

**Auth:** The app now has login and signup. Create an account at **Sign up**, then log in. Product API calls require a valid JWT. Grafana shows **Request count by user** so you can see activity per logged-in user.

## Local development (without full Docker stack)

- **Backend**: Start MongoDB (e.g. `docker run -p 27017:27017 mongo` or local install). Then:
  ```bash
  cd backend
  mvn spring-boot:run -Dspring-boot.run.profiles=local
  ```
  Or set `SPRING_DATA_MONGODB_URI=mongodb://localhost:27017/productsdb`.

- **Frontend**: From project root:
  ```bash
  cd frontend
  npm install
  npm run dev
  ```
  The Vite dev server proxies `/api` to `http://localhost:8080`.

## Project layout

- `backend/` – Spring Boot REST API, MongoDB, Actuator + Prometheus metrics
- `frontend/` – React + TypeScript + Vite product CRUD UI
- `monitoring/` – Prometheus config and Grafana provisioning (datasource + dashboard)
