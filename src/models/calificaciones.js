const db = require('../config/database.js');

function findAll(filtros = {}) {
  let sql = 'SELECT c.*, e.nombre AS estudiante_nombre, e.apellido AS estudiante_apellido, m.nombre AS materia_nombre FROM calificaciones c LEFT JOIN estudiantes e ON c.estudiante_id = e.id LEFT JOIN materias m ON c.materia_id = m.id WHERE 1=1';
  const params = [];
  if (filtros.estudiante_id) {
    sql += ' AND c.estudiante_id = ?';
    params.push(filtros.estudiante_id);
  }
  if (filtros.materia_id) {
    sql += ' AND c.materia_id = ?';
    params.push(filtros.materia_id);
  }
  if (filtros.periodo) {
    sql += ' AND c.periodo = ?';
    params.push(filtros.periodo);
  }
  sql += ' ORDER BY c.periodo DESC, c.created_at DESC';
  const stmt = db.prepare(sql);
  return stmt.all(...params);
}

function findById(id) {
  const stmt = db.prepare(
    'SELECT c.*, e.nombre AS estudiante_nombre, e.apellido AS estudiante_apellido, m.nombre AS materia_nombre FROM calificaciones c LEFT JOIN estudiantes e ON c.estudiante_id = e.id LEFT JOIN materias m ON c.materia_id = m.id WHERE c.id = ?'
  );
  return stmt.get(id);
}

function create(data) {
  const stmt = db.prepare(
    'INSERT INTO calificaciones (estudiante_id, materia_id, valor, periodo, tipo) VALUES (?, ?, ?, ?, ?)'
  );
  const result = stmt.run(
    data.estudiante_id,
    data.materia_id,
    data.valor,
    data.periodo || '2025-1',
    data.tipo || 'final'
  );
  return result.lastInsertRowid;
}

function findByEstudianteAndPeriodo(estudianteId, periodo) {
  const stmt = db.prepare(
    'SELECT c.*, m.nombre AS materia_nombre, m.ponderacion FROM calificaciones c LEFT JOIN materias m ON c.materia_id = m.id WHERE c.estudiante_id = ? AND c.periodo = ?'
  );
  return stmt.all(estudianteId, periodo);
}

module.exports = { findAll, findById, create, findByEstudianteAndPeriodo };
