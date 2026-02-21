# PROMEDIO – API

API de gestión académica para cálculo de promedios y seguimiento del desempeño (proyecto PROMEDIO).

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
cp .env.example .env
npm run init-db
```

## Ejecución

```bash
npm start
```

La API quedará disponible en `http://localhost:3000`.

## Endpoints

Ver archivo [ENDPOINTS.md](ENDPOINTS.md) en la raíz del proyecto o en la carpeta de entrega.

## Persistencia

Los datos se guardan en archivos JSON en la carpeta `data/` (estudiantes, materias, calificaciones). No se requiere instalación de base de datos ni compiladores. Para resetear los datos: `npm run init-db`.

## Estructura

- `src/config` – Configuración, almacenamiento y “base de datos” (JSON)
- `src/models` – Acceso a datos (estudiantes, materias, calificaciones)
- `src/services` – Lógica de negocio
- `src/routes` – Rutas Express
- `src/utils` – Cálculo de promedios
