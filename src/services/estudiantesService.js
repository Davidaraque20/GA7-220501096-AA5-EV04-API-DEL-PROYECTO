const estudiantesModel = require('../models/estudiantes.js');

function listar(filtros = {}) {
  return estudiantesModel.findAll(filtros);
}

function obtenerPorId(id) {
  const estudiante = estudiantesModel.findById(id);
  if (!estudiante) return null;
  return estudiante;
}

function crear(data) {
  if (!data.nombre || !data.apellido) {
    throw new Error('Nombre y apellido son obligatorios');
  }
  return estudiantesModel.create(data);
}

function actualizar(id, data) {
  const existe = estudiantesModel.findById(id);
  if (!existe) return null;
  if (!data.nombre || !data.apellido) {
    throw new Error('Nombre y apellido son obligatorios');
  }
  estudiantesModel.update(id, data);
  return estudiantesModel.findById(id);
}

function eliminar(id) {
  const changes = estudiantesModel.remove(id);
  return changes > 0;
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
