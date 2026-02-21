const express = require('express');
const router = express.Router();
const promediosService = require('../services/promediosService.js');

router.get('/', (req, res) => {
  try {
    const estudianteId = req.query.estudiante_id;
    const periodo = req.query.periodo;
    const ponderado = req.query.ponderado;
    if (!estudianteId || !periodo) {
      return res.status(400).json({
        error: 'Se requieren los parámetros estudiante_id y periodo',
      });
    }
    const resultado = promediosService.obtenerPromedios(estudianteId, periodo, ponderado);
    if (!resultado) return res.status(404).json({ error: 'Estudiante o periodo no encontrado' });
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
