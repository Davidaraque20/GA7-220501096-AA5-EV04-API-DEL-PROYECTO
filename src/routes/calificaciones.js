const express = require('express');
const router = express.Router();
const calificacionesService = require('../services/calificacionesService.js');

router.get('/', (req, res) => {
  try {
    const filtros = {
      estudiante_id: req.query.estudiante_id || undefined,
      materia_id: req.query.materia_id || undefined,
      periodo: req.query.periodo || undefined,
    };
    const lista = calificacionesService.listar(filtros);
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });
    const calificacion = calificacionesService.obtenerPorId(id);
    if (!calificacion) return res.status(404).json({ error: 'Calificación no encontrada' });
    res.json(calificacion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const calificacion = calificacionesService.registrar(req.body);
    res.status(201).json(calificacion);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
