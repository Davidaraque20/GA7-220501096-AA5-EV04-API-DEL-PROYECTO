const express = require('express');
const estudiantesRouter = require('./routes/estudiantes.js');
const materiasRouter = require('./routes/materias.js');
const calificacionesRouter = require('./routes/calificaciones.js');
const promediosRouter = require('./routes/promedios.js');

const app = express();
app.use(express.json());

app.use('/api/estudiantes', estudiantesRouter);
app.use('/api/materias', materiasRouter);
app.use('/api/calificaciones', calificacionesRouter);
app.use('/api/promedios', promediosRouter);

app.get('/api', (req, res) => {
  res.json({
    nombre: 'PROMEDIO API',
    version: '1.0',
    endpoints: {
      estudiantes: '/api/estudiantes',
      materias: '/api/materias',
      calificaciones: '/api/calificaciones',
      promedios: '/api/promedios',
    },
  });
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message || 'Error interno del servidor' });
});

module.exports = app;
