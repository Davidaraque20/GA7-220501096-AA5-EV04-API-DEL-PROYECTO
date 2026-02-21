const { load, save, nextId } = require('./store.js');

const tables = ['estudiantes', 'materias', 'calificaciones'];

function mainTable(sql) {
  const fromMatch = sql.match(/FROM\s+(\w+)/i);
  if (fromMatch) return fromMatch[1];
  const intoMatch = sql.match(/INSERT\s+INTO\s+(\w+)/i);
  if (intoMatch) return intoMatch[1];
  const updateMatch = sql.match(/UPDATE\s+(\w+)/i);
  if (updateMatch) return updateMatch[1];
  const deleteMatch = sql.match(/DELETE\s+FROM\s+(\w+)/i);
  if (deleteMatch) return deleteMatch[1];
  return tables.find((t) => sql.includes(t)) || 'estudiantes';
}

const db = {
  prepare(sql) {
    const table = mainTable(sql);
    const isCal = table === 'calificaciones';
    const isEst = table === 'estudiantes';
    const isMat = table === 'materias';

    return {
      all(...params) {
        let data = load(table);
        if (isCal && params[0]) data = data.filter((r) => r.estudiante_id === params[0]);
        if (isCal && params.length === 2 && params[1]) data = data.filter((r) => r.periodo === params[1]);
        if (isCal && params.length >= 3) {
          if (params[1]) data = data.filter((r) => r.materia_id === params[1]);
          if (params[2]) data = data.filter((r) => r.periodo === params[2]);
        }
        if (isEst && params.length && (params[0] === 0 || params[0] === 1)) {
          data = data.filter((r) => (r.activo ? 1 : 0) === params[0]);
        }
        if (isEst && params.some((p) => typeof p === 'string' && p.includes('%'))) {
          const term = (params.find((p) => typeof p === 'string') || '').replace(/%/g, '').toLowerCase();
          if (term) data = data.filter((r) => [r.nombre, r.apellido, r.documento].some((v) => (v || '').toLowerCase().includes(term)));
        }
        if (isMat && params.length && (params[0] === 0 || params[0] === 1)) {
          data = data.filter((r) => (r.activo ? 1 : 0) === params[0]);
        }
        if (sql.includes('ORDER BY apellido')) data = [...data].sort((a, b) => (a.apellido || '').localeCompare(b.apellido || '') || (a.nombre || '').localeCompare(b.nombre || ''));
        if (isMat && sql.includes('ORDER BY nombre')) data = [...data].sort((a, b) => (a.nombre || '').localeCompare(b.nombre || ''));
        if (isCal && sql.includes('ORDER BY')) data = [...data].sort((a, b) => (b.periodo || '').localeCompare(a.periodo || ''));
        if (isCal && sql.includes('LEFT JOIN')) {
          const estudiantes = load('estudiantes');
          const materias = load('materias');
          return data.map((c) => {
            const mat = materias.find((m) => m.id === c.materia_id);
            return {
              ...c,
              estudiante_nombre: estudiantes.find((e) => e.id === c.estudiante_id)?.nombre,
              estudiante_apellido: estudiantes.find((e) => e.id === c.estudiante_id)?.apellido,
              materia_nombre: mat?.nombre,
              ponderacion: mat?.ponderacion ?? 1,
            };
          });
        }
        return data;
      },
      get(...params) {
        const id = params[0];
        const data = load(table);
        let row = data.find((r) => r.id === id);
        if (row && isCal && sql.includes('LEFT JOIN')) {
          const estudiantes = load('estudiantes');
          const materias = load('materias');
          row = { ...row, estudiante_nombre: estudiantes.find((e) => e.id === row.estudiante_id)?.nombre, estudiante_apellido: estudiantes.find((e) => e.id === row.estudiante_id)?.apellido, materia_nombre: materias.find((m) => m.id === row.materia_id)?.nombre };
        }
        return row || undefined;
      },
      run(...params) {
        let data = load(table);
        if (sql.includes('INSERT INTO estudiantes')) {
          const id = nextId(data);
          data.push({ id, nombre: params[0], apellido: params[1], documento: params[2] ?? null, email_contacto: params[3] ?? null, activo: params[4] !== undefined ? params[4] : 1, created_at: new Date().toISOString() });
          save(table, data);
          return { lastInsertRowid: id, changes: 1 };
        }
        if (sql.includes('INSERT INTO materias')) {
          const id = nextId(data);
          data.push({ id, nombre: params[0], codigo: params[1] ?? null, ponderacion: params[2] ?? 1, activo: params[3] !== undefined ? params[3] : 1, created_at: new Date().toISOString() });
          save(table, data);
          return { lastInsertRowid: id, changes: 1 };
        }
        if (sql.includes('INSERT INTO calificaciones')) {
          const id = nextId(data);
          data.push({ id, estudiante_id: params[0], materia_id: params[1], valor: params[2], periodo: params[3] || '2025-1', tipo: params[4] || 'final', created_at: new Date().toISOString() });
          save(table, data);
          return { lastInsertRowid: id, changes: 1 };
        }
        if (sql.includes('UPDATE estudiantes')) {
          const idx = data.findIndex((r) => r.id === params[5]);
          if (idx === -1) return { changes: 0 };
          data[idx] = { ...data[idx], nombre: params[0], apellido: params[1], documento: params[2] ?? null, email_contacto: params[3] ?? null, activo: params[4] !== undefined ? params[4] : 1 };
          save(table, data);
          return { changes: 1 };
        }
        if (sql.includes('UPDATE materias')) {
          const idx = data.findIndex((r) => r.id === params[4]);
          if (idx === -1) return { changes: 0 };
          data[idx] = { ...data[idx], nombre: params[0], codigo: params[1] ?? null, ponderacion: params[2] ?? 1, activo: params[3] !== undefined ? params[3] : 1 };
          save(table, data);
          return { changes: 1 };
        }
        if (sql.includes('DELETE FROM')) {
          const before = data.length;
          data = data.filter((r) => r.id !== params[0]);
          save(table, data);
          return { changes: before - data.length };
        }
        return { changes: 0 };
      },
    };
  },
};

module.exports = db;
