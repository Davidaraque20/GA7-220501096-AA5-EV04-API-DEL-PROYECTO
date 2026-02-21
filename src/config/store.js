const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../../data');
const files = {
  estudiantes: path.join(dataDir, 'estudiantes.json'),
  materias: path.join(dataDir, 'materias.json'),
  calificaciones: path.join(dataDir, 'calificaciones.json'),
};

function ensureDir() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
}

function load(table) {
  ensureDir();
  const file = files[table];
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function save(table, data) {
  ensureDir();
  fs.writeFileSync(files[table], JSON.stringify(data, null, 2), 'utf8');
}

function nextId(arr) {
  if (arr.length === 0) return 1;
  return Math.max(...arr.map((x) => x.id)) + 1;
}

module.exports = { load, save, nextId };
