require('dotenv').config();
const { save } = require('./store.js');

save('estudiantes', []);
save('materias', []);
save('calificaciones', []);
console.log('Base de datos inicializada correctamente (almacenamiento JSON).');
