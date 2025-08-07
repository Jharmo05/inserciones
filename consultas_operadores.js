
use('global_sports_db');


db.atletas.find({
  fechaNacimiento: { $gte: new Date('1995-01-01'), $lte: new Date('2000-12-31') }
});


db.delegaciones.find({
  'medallero.oro': { $gt: 10 }
});


db.atletas.find({
  medallas: { $in: ['oro', 'plata'] }
});


db.competencias.find({
  $and: [
    { fecha: { $gt: new Date('2025-08-10T00:00:00Z') } },
    { lugar: { $ne: 'Piscina Olímpica A' } }
  ]
});


db.delegaciones.find({
  $or: [
    { continente: 'Europa' },
    { continente: 'Asia' }
  ]
});


db.atletas.find({
  delegacion: { $ne: 'JPN' },
  medallas: { $nin: [null, []] }
});


db.competencias.find({
  $or: [
    { disciplina: 'Natación' },
    { disciplina: 'Atletismo' }
  ],
  resultados: { $size: { $gte: 2 } }
});


db.delegaciones.find({
  'medallero.bronce': { $lt: 10 }
});


db.competencias.find({
  'resultados.0.idDelegacion': 'AUS',
  'resultados.0.posicion': 1
});


db.atletas.find({
  medallas: { $all: ['oro', 'plata'] }
});