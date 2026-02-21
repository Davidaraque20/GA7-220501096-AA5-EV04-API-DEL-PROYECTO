# Memory Bank – Proyecto PROMEDIO

Información central del proyecto para consulta y generación de evidencias.

---

## Descripción general

**PROMEDIO** es una plataforma de gestión académica diseñada para administrar, calcular y comunicar el rendimiento escolar de manera automatizada, clara y eficiente.

Centraliza la información académica y transforma las calificaciones en datos organizados, comprensibles y accionables para estudiantes, docentes y padres de familia.

---

## Objetivo

Automatizar el cálculo de promedios y el seguimiento del desempeño académico, reduciendo errores manuales y mejorando la comunicación entre la institución educativa y las familias.

---

## Funcionalidades principales

- Gestión de estudiantes
- Gestión de materias
- Registro de calificaciones
- Cálculo automático de promedios
- Visualización del rendimiento académico
- Envío de notificaciones personalizadas a padres de familia

---

## Tecnologías y lenguaje

- **Lenguaje:** JavaScript (Node.js)
- **API:** Express.js
- **Arquitectura:** Orientada a servicios (modular y escalable)
- **Persistencia:** Base de datos relacional

Principios: separación de responsabilidades, escalabilidad y mantenimiento a largo plazo.

---

## Estado actual del proyecto

Fase de desarrollo backend:

- Diseño de la arquitectura del sistema
- Definición de entidades principales: estudiantes, materias, notas
- Construcción de endpoints para la gestión académica
- Implementación de la lógica de cálculo de promedios

Etapa estructural; posteriormente se integrarán autenticación, notificaciones automatizadas e interfaz de usuario.

---

## Valor del proyecto

PROMEDIO transforma datos académicos en información estructurada, facilitando la toma de decisiones y mejorando la transparencia en el proceso educativo.

---

## Referencia del plan de backend

- Estructura: `src/` con `config/`, `routes/`, `services/`, `models/`, `utils/`
- Entidades: **estudiantes**, **materias**, **calificaciones**
- API: CRUD estudiantes y materias; registro y consulta de calificaciones; endpoint de promedios por estudiante y periodo
- Cálculo de promedios: servicio/util que promedia notas por periodo (simple o ponderado por materia)

Plan detallado: ver archivo de plan en `.cursor/plans/` (Backend PROMEDIO desde cero).
