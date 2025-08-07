
use('global_sports_db');

db.delegaciones.find({ continente: 'Europa' });

db.atletas.find({ delegacion: 'BRA' });

db.competencias.find({ disciplina: 'Esgrima' });

db.atletas.find({ medallas: { $size: 0 } });

db.competencias.find({ fecha: new Date('2025-08-12T10:00:00Z') });