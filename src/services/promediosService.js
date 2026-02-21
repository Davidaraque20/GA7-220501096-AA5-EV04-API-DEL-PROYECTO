const estudiantesModel = require('../models/estudiantes.js');
const { obtenerPromediosPorEstudianteYPeriodo } = require('../utils/promedios.js');

function obtenerPromedios(estudianteId, periodo, ponderado = false) {
  const estudiante = estudiantesModel.findById(estudianteId);
  if (!estudiante) return null;
  if (!periodo) return null;
  return obtenerPromediosPorEstudianteYPeriodo(estudianteId, periodo, ponderado === 'true' || ponderado === true);
}

module.exports = { obtenerPromedios };
