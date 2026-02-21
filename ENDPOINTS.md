# ENDPOINTS – API PROMEDIO

**Base URL:** `http://localhost:3000`

---

## Resumen

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api | Información de la API |
| GET | /api/estudiantes | Listar estudiantes |
| GET | /api/estudiantes/:id | Obtener un estudiante |
| POST | /api/estudiantes | Crear estudiante |
| PUT | /api/estudiantes/:id | Actualizar estudiante |
| DELETE | /api/estudiantes/:id | Eliminar estudiante |
| GET | /api/materias | Listar materias |
| GET | /api/materias/:id | Obtener una materia |
| POST | /api/materias | Crear materia |
| PUT | /api/materias/:id | Actualizar materia |
| DELETE | /api/materias/:id | Eliminar materia |
| GET | /api/calificaciones | Listar calificaciones |
| GET | /api/calificaciones/:id | Obtener una calificación |
| POST | /api/calificaciones | Registrar calificación |
| GET | /api/promedios | Obtener promedios por estudiante y periodo |

---

## Detalle

### GET /api

Devuelve nombre, versión y listado de recursos de la API.

---

### Estudiantes

**GET /api/estudiantes**  
Lista todos los estudiantes.  
Query opcional: `activo` (true/false), `busqueda` (texto en nombre, apellido o documento).

**GET /api/estudiantes/:id**  
Devuelve el estudiante con el `id` indicado.

**POST /api/estudiantes**  
Crea un estudiante.  
Body (JSON): `nombre`, `apellido`, `documento` (opcional), `email_contacto` (opcional), `activo` (opcional, default true).

**PUT /api/estudiantes/:id**  
Actualiza el estudiante con el `id` indicado.  
Body (JSON): mismos campos que POST.

**DELETE /api/estudiantes/:id**  
Elimina el estudiante con el `id` indicado.

---

### Materias

**GET /api/materias**  
Lista todas las materias.  
Query opcional: `activo` (true/false).

**GET /api/materias/:id**  
Devuelve la materia con el `id` indicado.

**POST /api/materias**  
Crea una materia.  
Body (JSON): `nombre`, `codigo` (opcional), `ponderacion` (opcional, default 1), `activo` (opcional, default true).

**PUT /api/materias/:id**  
Actualiza la materia con el `id` indicado.

**DELETE /api/materias/:id**  
Elimina la materia con el `id` indicado.

---

### Calificaciones

**GET /api/calificaciones**  
Lista calificaciones.  
Query opcional: `estudiante_id`, `materia_id`, `periodo`.

**GET /api/calificaciones/:id**  
Devuelve la calificación con el `id` indicado.

**POST /api/calificaciones**  
Registra una calificación.  
Body (JSON): `estudiante_id`, `materia_id`, `valor` (0–5), `periodo` (opcional, ej. "2025-1"), `tipo` (opcional, default "final").

---

### Promedios

**GET /api/promedios**  
Obtiene el promedio de un estudiante en un periodo.  
Query obligatorio: `estudiante_id`, `periodo`.  
Query opcional: `ponderado` (true/false) para promedio ponderado por materia.

Respuesta: `estudiante_id`, `periodo`, `cantidad_materias`, `notas_por_materia`, `promedio_general`, `ponderado`.
