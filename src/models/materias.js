const db = require('../config/database.js');

function findAll(filtros = {}) {
  let sql = 'SELECT * FROM materias WHERE 1=1';
  const params = [];
  if (filtros.activo !== undefined) {
    sql += ' AND activo = ?';
    params.push(filtros.activo ? 1 : 0);
  }
  sql += ' ORDER BY nombre';
  const stmt = db.prepare(sql);
  return stmt.all(...params);
}

function findById(id) {
  const stmt = db.prepare('SELECT * FROM materias WHERE id = ?');
  return stmt.get(id);
}

function create(data) {
  const stmt = db.prepare(
    'INSERT INTO materias (nombre, codigo, ponderacion, activo) VALUES (?, ?, ?, ?)'
  );
  const result = stmt.run(
    data.nombre,
    data.codigo ?? null,
    data.ponderacion ?? 1,
    data.activo !== undefined ? (data.activo ? 1 : 0) : 1
  );
  return result.lastInsertRowid;
}

function update(id, data) {
  const stmt = db.prepare(
    'UPDATE materias SET nombre = ?, codigo = ?, ponderacion = ?, activo = ? WHERE id = ?'
  );
  const result = stmt.run(
    data.nombre,
    data.codigo ?? null,
    data.ponderacion ?? 1,
    data.activo !== undefined ? (data.activo ? 1 : 0) : 1,
    id
  );
  return result.changes;
}

function remove(id) {
  const stmt = db.prepare('DELETE FROM materias WHERE id = ?');
  const result = stmt.run(id);
  return result.changes;
}

module.exports = { findAll, findById, create, update, remove };
