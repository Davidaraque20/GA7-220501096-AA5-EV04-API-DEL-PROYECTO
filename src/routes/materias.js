const express = require('express');
const router = express.Router();
const materiasService = require('../services/materiasService.js');

router.get('/', (req, res) => {
  try {
    const filtros = {
      activo: req.query.activo !== undefined ? req.query.activo === 'true' : undefined,
    };
    const lista = materiasService.listar(filtros);
    res.json(lista);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });
    const materia = materiasService.obtenerPorId(id);
    if (!materia) return res.status(404).json({ error: 'Materia no encontrada' });
    res.json(materia);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const id = materiasService.crear(req.body);
    const materia = materiasService.obtenerPorId(id);
    res.status(201).json(materia);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });
    const materia = materiasService.actualizar(id, req.body);
    if (!materia) return res.status(404).json({ error: 'Materia no encontrada' });
    res.json(materia);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido' });
    const ok = materiasService.eliminar(id);
    if (!ok) return res.status(404).json({ error: 'Materia no encontrada' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
