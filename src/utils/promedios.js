const calificacionesModel = require('../models/calificaciones.js');

function round2(value) {
  return Math.round(value * 100) / 100;
}

function calcularPromedioSimple(calificaciones) {
  if (!calificaciones || calificaciones.length === 0) return null;
  const suma = calificaciones.reduce((acc, c) => acc + c.valor, 0);
  return round2(suma / calificaciones.length);
}

function calcularPromedioPonderado(calificaciones) {
  if (!calificaciones || calificaciones.length === 0) return null;
  let sumaPonderada = 0;
  let sumaPesos = 0;
  for (const c of calificaciones) {
    const peso = c.ponderacion ?? 1;
    sumaPonderada += c.valor * peso;
    sumaPesos += peso;
  }
  if (sumaPesos === 0) return null;
  return round2(sumaPonderada / sumaPesos);
}

function obtenerPromediosPorEstudianteYPeriodo(estudianteId, periodo, ponderado = false) {
  const calificaciones = calificacionesModel.findByEstudianteAndPeriodo(estudianteId, periodo);
  const promedio = ponderado
    ? calcularPromedioPonderado(calificaciones)
    : calcularPromedioSimple(calificaciones);
  const porMateria = calificaciones.map((c) => ({
    materia_id: c.materia_id,
    materia_nombre: c.materia_nombre,
    valor: c.valor,
  }));
  return {
    estudiante_id: parseInt(estudianteId, 10),
    periodo,
    cantidad_materias: calificaciones.length,
    notas_por_materia: porMateria,
    promedio_general: promedio,
    ponderado,
  };
}

module.exports = {
  calcularPromedioSimple,
  calcularPromedioPonderado,
  obtenerPromediosPorEstudianteYPeriodo,
};
