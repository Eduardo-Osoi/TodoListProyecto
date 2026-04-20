# 📝 Todo App — React + FastAPI + SQLite

Aplicación de tareas fullstack con frontend en React y backend en FastAPI.

---

## Stack

| Capa       | Tecnología              |
|------------|-------------------------|
| Frontend   | React 18 + Vite         |
| Backend    | FastAPI 0.115           |
| Base datos | SQLite (sin instalación)|
| ORM        | SQLAlchemy 2.0          |
| Validación | Pydantic v2             |

---

## Estructura del proyecto

```
todo_app/
├── backend/
│   ├── app/
│   │   ├── main.py          ← FastAPI app + CORS
│   │   ├── database.py      ← Conexión SQLite
│   │   ├── models/
│   │   │   └── task_model.py
│   │   ├── schemas/
│   │   │   └── task_schema.py
│   │   ├── crud/
│   │   │   └── task_crud.py
│   │   └── routers/
│   │       └── tasks.py
│   ├── run.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── index.css
    │   ├── components/
    │   │   ├── StatsBar.jsx
    │   │   ├── TaskForm.jsx
    │   │   ├── TaskItem.jsx
    │   │   └── TaskList.jsx
    │   └── services/
    │       └── api.js
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Cómo ejecutarlo en VS Code

Necesitas **dos terminales abiertas** (una para backend, otra para frontend).

### Terminal 1 — Backend

```bash
cd todo_app
cd backend

# Crear entorno virtual
python -m venv .venv

# Activar (Windows)
.venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Correr el servidor
python run.py
```

Backend corriendo en: **http://localhost:8000**
Swagger UI en: **http://localhost:8000/docs**

---

### Terminal 2 — Frontend

```bash
cd todo_app
cd frontend

# Instalar dependencias
npm install

# Correr en modo desarrollo
npm run dev
```

Frontend corriendo en: **http://localhost:5173**

---

## Endpoints de la API

| Método   | Ruta                  | Descripción              |
|----------|-----------------------|--------------------------|
| `GET`    | `/api/tasks/`         | Listar todas las tareas  |
| `GET`    | `/api/tasks/stats`    | Estadísticas             |
| `GET`    | `/api/tasks/{id}`     | Obtener tarea por ID     |
| `POST`   | `/api/tasks/`         | Crear tarea              |
| `PUT`    | `/api/tasks/{id}`     | Actualizar tarea         |
| `DELETE` | `/api/tasks/{id}`     | Eliminar tarea           |
| `GET`    | `/health`             | Health check             |
| `GET`    | `/docs`               | Swagger UI               |

---

## Funcionalidades

- Crear tareas con título y descripción opcional
- Marcar tareas como completadas / pendientes
- Eliminar tareas
- Filtrar por: Todas / Pendientes / Completadas
- Estadísticas en tiempo real (total, pendientes, completadas)
- Datos persistidos en SQLite


