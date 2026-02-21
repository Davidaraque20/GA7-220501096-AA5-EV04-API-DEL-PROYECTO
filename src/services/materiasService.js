const materiasModel = require('../models/materias.js');

function listar(filtros = {}) {
  return materiasModel.findAll(filtros);
}

function obtenerPorId(id) {
  return materiasModel.findById(id) || null;
}

function crear(data) {
  if (!data.nombre) {
    throw new Error('El nombre de la materia es obligatorio');
  }
  return materiasModel.create(data);
}

function actualizar(id, data) {
  const existe = materiasModel.findById(id);
  if (!existe) return null;
  if (!data.nombre) {
    throw new Error('El nombre de la materia es obligatorio');
  }
  materiasModel.update(id, data);
  return materiasModel.findById(id);
}

function eliminar(id) {
  const changes = materiasModel.remove(id);
  return changes > 0;
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
