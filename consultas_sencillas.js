// Archivo: consultas_sencillas.js

// Conectarse a la base de datos
use('global_sports_db');

// 1. Buscar todas las delegaciones de Europa.
db.delegaciones.find({ continente: 'Europa' });

// 2. Consultar atletas de un país específico (Brasil).
db.atletas.find({ delegacion: 'BRA' });

// 3. Listar competencias de una disciplina específica (Esgrima).
db.competencias.find({ disciplina: 'Esgrima' });

// 4. Mostrar todos los atletas que no han ganado medallas.
db.atletas.find({ medallas: { $size: 0 } });

// 5. Buscar competencias programadas para el 12 de agosto de 2025.
db.competencias.find({ fecha: new Date('2025-08-12T10:00:00Z') });