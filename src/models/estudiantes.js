const db = require('../config/database.js');

function findAll(filtros = {}) {
  let sql = 'SELECT * FROM estudiantes WHERE 1=1';
  const params = [];
  if (filtros.activo !== undefined) {
    sql += ' AND activo = ?';
    params.push(filtros.activo ? 1 : 0);
  }
  if (filtros.busqueda) {
    sql += ' AND (nombre LIKE ? OR apellido LIKE ? OR documento LIKE ?)';
    const term = `%${filtros.busqueda}%`;
    params.push(term, term, term);
  }
  sql += ' ORDER BY apellido, nombre';
  const stmt = db.prepare(sql);
  return stmt.all(...params);
}

function findById(id) {
  const stmt = db.prepare('SELECT * FROM estudiantes WHERE id = ?');
  return stmt.get(id);
}

function create(data) {
  const stmt = db.prepare(
    'INSERT INTO estudiantes (nombre, apellido, documento, email_contacto, activo) VALUES (?, ?, ?, ?, ?)'
  );
  const result = stmt.run(
    data.nombre,
    data.apellido,
    data.documento ?? null,
    data.email_contacto ?? null,
    data.activo !== undefined ? (data.activo ? 1 : 0) : 1
  );
  return result.lastInsertRowid;
}

function update(id, data) {
  const stmt = db.prepare(
    'UPDATE estudiantes SET nombre = ?, apellido = ?, documento = ?, email_contacto = ?, activo = ? WHERE id = ?'
  );
  const result = stmt.run(
    data.nombre,
    data.apellido,
    data.documento ?? null,
    data.email_contacto ?? null,
    data.activo !== undefined ? (data.activo ? 1 : 0) : 1,
    id
  );
  return result.changes;
}

function remove(id) {
  const stmt = db.prepare('DELETE FROM estudiantes WHERE id = ?');
  const result = stmt.run(id);
  return result.changes;
}

module.exports = { findAll, findById, create, update, remove };
