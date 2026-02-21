const calificacionesModel = require('../models/calificaciones.js');
const estudiantesModel = require('../models/estudiantes.js');
const materiasModel = require('../models/materias.js');

const NOTA_MIN = 0;
const NOTA_MAX = 5;

function listar(filtros = {}) {
  return calificacionesModel.findAll(filtros);
}

function obtenerPorId(id) {
  return calificacionesModel.findById(id) || null;
}

function registrar(data) {
  const valor = parseFloat(data.valor);
  if (isNaN(valor) || valor < NOTA_MIN || valor > NOTA_MAX) {
    throw new Error(`La nota debe estar entre ${NOTA_MIN} y ${NOTA_MAX}`);
  }
  const estudiante = estudiantesModel.findById(data.estudiante_id);
  if (!estudiante) throw new Error('Estudiante no encontrado');
  const materia = materiasModel.findById(data.materia_id);
  if (!materia) throw new Error('Materia no encontrada');

  const id = calificacionesModel.create({
    estudiante_id: data.estudiante_id,
    materia_id: data.materia_id,
    valor,
    periodo: data.periodo || '2025-1',
    tipo: data.tipo || 'final',
  });
  return calificacionesModel.findById(id);
}

module.exports = { listar, obtenerPorId, registrar };
