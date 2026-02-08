# ERP Web para trabajadores independientes

Aplicación ERP moderna para freelancers y pequeños emprendedores.

## Estructura

```
backend/
  app/
    auth/
    core/
    models/
    routers/
    schemas/
    services/
frontend/
  src/
    components/
    layouts/
    pages/
```

## Requisitos

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+

## Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Endpoints

La API se documenta automáticamente en `http://localhost:8000/docs`.
