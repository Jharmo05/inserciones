// Archivo: consultas_operadores.js

// Conectarse a la base de datos
use('global_sports_db');

// 1. Atletas nacidos entre 1995 y 2000 ($gte, $lte)
db.atletas.find({
  fechaNacimiento: { $gte: new Date('1995-01-01'), $lte: new Date('2000-12-31') }
});

// 2. Delegaciones con más de 10 medallas de oro ($gt)
db.delegaciones.find({
  'medallero.oro': { $gt: 10 }
});

// 3. Atletas que han ganado medallas de oro O plata ($in)
db.atletas.find({
  medallas: { $in: ['oro', 'plata'] }
});

// 4. Competencias programadas para después del 10 de agosto y que no sean en la "Piscina Olímpica" ($gt, $ne, $and)
db.competencias.find({
  $and: [
    { fecha: { $gt: new Date('2025-08-10T00:00:00Z') } },
    { lugar: { $ne: 'Piscina Olímpica A' } }
  ]
});

// 5. Delegaciones de Europa O Asia ($or)
db.delegaciones.find({
  $or: [
    { continente: 'Europa' },
    { continente: 'Asia' }
  ]
});

// 6. Atletas que NO son de Japón y tienen medallas ($nin, $ne)
db.atletas.find({
  delegacion: { $ne: 'JPN' },
  medallas: { $nin: [null, []] }
});

// 7. Buscar competencias de natación o atletismo con más de 2 resultados (subdocumentos)
db.competencias.find({
  $or: [
    { disciplina: 'Natación' },
    { disciplina: 'Atletismo' }
  ],
  resultados: { $size: { $gte: 2 } }
});

// 8. Delegaciones con menos de 10 medallas de bronce ($lt)
db.delegaciones.find({
  'medallero.bronce': { $lt: 10 }
});

// 9. Competencias donde el primer lugar fue un atleta de Australia
db.competencias.find({
  'resultados.0.idDelegacion': 'AUS',
  'resultados.0.posicion': 1
});

// 10. Atletas con medallas de oro y plata (array matching)
db.atletas.find({
  medallas: { $all: ['oro', 'plata'] }
});