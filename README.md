
# Globant Team Manager

Aplicación full‑stack (React + Node.js/Express + MySQL) para gestionar proyectos, colaboradores y asignaciones. Contenerizada con Docker Compose.

## Arquitectura

- **frontend**: React (Vite) con React Router, Formik + Yup, Axios.
- **backend**: Node.js + Express + Sequelize + JWT + seguridad básica (CORS, Helmet, Rate Limit, XSS clean).
- **db**: MySQL 8 con *init scripts* para crear DB/tablas y semillas mínimas.
- **(extra)** `ml-service`: microservicio Flask (regresión lineal) para predecir carga laboral.

```mermaid
erDiagram
  usuarios {
    int id PK
    varchar nombre
    varchar correo UNIQUE
    varchar password
    varchar rol
  }
  proyectos {
    int id PK
    varchar nombre
    text descripcion
    varchar estado
    date fecha_inicio
    date fecha_fin
  }
  asignaciones {
    int id PK
    int id_usuario FK
    int id_proyecto FK
    varchar rol
    int horas_semana
  }

  usuarios ||--o{ asignaciones : tiene
  proyectos ||--o{ asignaciones : recibe
```

## Ramas sugeridas (Git Flow)

- `main` (producción)
- `develop` (desarrollo)
- `feature/frontend`, `feature/backend`, `feature/docker`, `feature/ml-service`

## Variables de entorno

Cree `backend/.env` a partir de `backend/.env.example`:

```
NODE_ENV=development
PORT=4000
JWT_SECRET=supersecret_change_me
CORS_ORIGIN=http://localhost:3000

DB_HOST=db
DB_PORT=3306
DB_NAME=globant_db
DB_USER=root
DB_PASS=rootpass
```

Para el front (opcional), puede crear `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:4000
```

## Docker Compose (todo con un comando)

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000/api/health
- MySQL: localhost:3306 (usuario: root / pass: rootpass / DB: globant_db)

## Scripts útiles (local sin Docker)

### Backend
```bash
cd backend
npm i
cp .env.example .env
npm run dev
```

### Frontend
```bash
cd frontend
npm i
npm run dev -- --host
```

## Endpoints principales

- `POST /api/login` (JWT)
- `GET /api/projects` (listado)
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

Todas las rutas de proyectos requieren **Bearer Token** (JWT).

## Evidencias

- `db/init/01_schema.sql`: DDL de tablas
- `db/init/02_seed.sql`: datos iniciales (proyectos demo)
- Capturas y video: ver instrucciones del enunciado.

## Extra: ML Service

- `ml-service/app.py`: servicio Flask que estima **horas_semana** por rol usando regresión lineal simple.
- Consumido desde el backend en `/api/ml/predict` (opcional).

---

© Globant Perú S.A.C. — Uso académico.
