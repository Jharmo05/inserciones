use('global_sports_db');


db.delegaciones.drop();
db.atletas.drop();
db.competencias.drop();


const delegacionesData = [
  { nombrePais: 'Japón', codigoPais: 'JPN', continente: 'Asia', medallero: { oro: 12, plata: 8, bronce: 5 } },
  { nombrePais: 'Alemania', codigoPais: 'GER', continente: 'Europa', medallero: { oro: 9, plata: 15, bronce: 11 } },
  { nombrePais: 'Canadá', codigoPais: 'CAN', continente: 'América del Norte', medallero: { oro: 7, plata: 6, bronce: 9 } },
  { nombrePais: 'Egipto', codigoPais: 'EGY', continente: 'África', medallero: { oro: 2, plata: 3, bronce: 1 } },
  { nombrePais: 'Brasil', codigoPais: 'BRA', continente: 'América del Sur', medallero: { oro: 8, plata: 7, bronce: 10 } },
  { nombrePais: 'Australia', codigoPais: 'AUS', continente: 'Oceanía', medallero: { oro: 10, plata: 10, bronce: 12 } },
  { nombrePais: 'Sudáfrica', codigoPais: 'RSA', continente: 'África', medallero: { oro: 3, plata: 2, bronce: 4 } },
  { nombrePais: 'Rusia', codigoPais: 'RUS', continente: 'Europa', medallero: { oro: 15, plata: 12, bronce: 13 } },
  { nombrePais: 'México', codigoPais: 'MEX', continente: 'América del Norte', medallero: { oro: 4, plata: 5, bronce: 8 } },
  { nombrePais: 'Francia', codigoPais: 'FRA', continente: 'Europa', medallero: { oro: 6, plata: 9, bronce: 7 } },
  { nombrePais: 'China', codigoPais: 'CHN', continente: 'Asia', medallero: { oro: 20, plata: 18, bronce: 16 } },
  { nombrePais: 'España', codigoPais: 'ESP', continente: 'Europa', medallero: { oro: 5, plata: 4, bronce: 6 } },
  { nombrePais: 'Argentina', codigoPais: 'ARG', continente: 'América del Sur', medallero: { oro: 1, plata: 3, bronce: 2 } },
  { nombrePais: 'Italia', codigoPais: 'ITA', continente: 'Europa', medallero: { oro: 11, plata: 10, bronce: 9 } },
  { nombrePais: 'Corea del Sur', codigoPais: 'KOR', continente: 'Asia', medallero: { oro: 7, plata: 8, bronce: 5 } },
];
db.delegaciones.insertMany(delegacionesData);


const atletasData = [
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a01"), nombreCompleto: 'Hiroshi Tanaka', fechaNacimiento: new Date('1995-03-22'), genero: 'Masculino', delegacion: 'JPN', disciplina: 'Judo', medallas: ['oro', 'bronce'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a02"), nombreCompleto: 'Lena Müller', fechaNacimiento: new Date('2001-07-10'), genero: 'Femenino', delegacion: 'GER', disciplina: 'Atletismo', medallas: ['plata'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a03"), nombreCompleto: 'Sarah Lévesque', fechaNacimiento: new Date('1998-01-15'), genero: 'Femenino', delegacion: 'CAN', disciplina: 'Natación', medallas: ['oro', 'plata'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a04"), nombreCompleto: 'Ahmed Hassan', fechaNacimiento: new Date('1999-05-30'), genero: 'Masculino', delegacion: 'EGY', disciplina: 'Boxeo', medallas: ['bronce'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a05"), nombreCompleto: 'Gabriel Silva', fechaNacimiento: new Date('2000-09-02'), genero: 'Masculino', delegacion: 'BRA', disciplina: 'Fútbol', medallas: ['oro'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a06"), nombreCompleto: 'Chloe Peterson', fechaNacimiento: new Date('1997-11-20'), genero: 'Femenino', delegacion: 'AUS', disciplina: 'Natación', medallas: ['oro', 'oro'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a07"), nombreCompleto: 'Sipho Ngubane', fechaNacimiento: new Date('1994-06-08'), genero: 'Masculino', delegacion: 'RSA', disciplina: 'Atletismo', medallas: [] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a08"), nombreCompleto: 'Ivan Kuznetsov', fechaNacimiento: new Date('1996-04-25'), genero: 'Masculino', delegacion: 'RUS', disciplina: 'Gimnasia', medallas: ['plata', 'plata', 'bronce'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a09"), nombreCompleto: 'Sofia Rodriguez', fechaNacimiento: new Date('2002-08-18'), genero: 'Femenino', delegacion: 'MEX', disciplina: 'Esgrima', medallas: ['oro'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a10"), nombreCompleto: 'Lucas Dubois', fechaNacimiento: new Date('1993-10-05'), genero: 'Masculino', delegacion: 'FRA', disciplina: 'Ciclismo', medallas: ['plata', 'bronce'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a11"), nombreCompleto: 'Wei Chen', fechaNacimiento: new Date('2003-02-28'), genero: 'Femenino', delegacion: 'CHN', disciplina: 'Bádminton', medallas: ['oro'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a12"), nombreCompleto: 'Javier Torres', fechaNacimiento: new Date('1999-04-12'), genero: 'Masculino', delegacion: 'ESP', disciplina: 'Baloncesto', medallas: [] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a13"), nombreCompleto: 'Paula Fernández', fechaNacimiento: new Date('2000-06-21'), genero: 'Femenino', delegacion: 'ARG', disciplina: 'Hockey', medallas: ['bronce'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a14"), nombreCompleto: 'Marco Rossi', fechaNacimiento: new Date('1997-09-08'), genero: 'Masculino', delegacion: 'ITA', disciplina: 'Esgrima', medallas: ['oro', 'plata'] },
  { _id: ObjectId("60d5ec49b14c3a2f8c5b2a15"), nombreCompleto: 'Ji-Eun Park', fechaNacimiento: new Date('1996-12-03'), genero: 'Femenino', delegacion: 'KOR', disciplina: 'Tiro con arco', medallas: ['oro', 'plata'] },
];
db.atletas.insertMany(atletasData);


const competenciasData = [
  {
    nombreEvento: 'Final 100m Estilo Libre Femenino',
    disciplina: 'Natación',
    fecha: new Date('2025-08-10T14:30:00Z'),
    lugar: 'Piscina Olímpica A',
    resultados: [
      { posicion: 1, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a06"), idDelegacion: 'AUS', tiempoRecord: 53.45, medalla: 'oro' },
      { posicion: 2, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a03"), idDelegacion: 'CAN', tiempoRecord: 53.91, medalla: 'plata' },
      { posicion: 3, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a11"), idDelegacion: 'CHN', tiempoRecord: 54.12, medalla: 'bronce' }
    ]
  },
  {
    nombreEvento: 'Final Judo Peso Ligero Masculino',
    disciplina: 'Judo',
    fecha: new Date('2025-08-12T10:00:00Z'),
    lugar: 'Arena de Lucha',
    resultados: [
      { posicion: 1, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a01"), idDelegacion: 'JPN', tiempoRecord: null, medalla: 'oro' },
      { posicion: 2, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a08"), idDelegacion: 'RUS', tiempoRecord: null, medalla: 'plata' },
      { posicion: 3, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a04"), idDelegacion: 'EGY', tiempoRecord: null, medalla: 'bronce' }
    ]
  },
  {
    nombreEvento: 'Maratón Masculina',
    disciplina: 'Atletismo',
    fecha: new Date('2025-08-15T08:00:00Z'),
    lugar: 'Calles de la Ciudad',
    resultados: [
      { posicion: 1, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a02"), idDelegacion: 'GER', tiempoRecord: '2:08:45', medalla: 'oro' },
      { posicion: 2, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a07"), idDelegacion: 'RSA', tiempoRecord: '2:10:12', medalla: 'plata' }
    ]
  },
  {
    nombreEvento: 'Clasificatorias Ciclismo Contrarreloj',
    disciplina: 'Ciclismo',
    fecha: new Date('2025-08-11T13:00:00Z'),
    lugar: 'Pista de Ciclismo',
    resultados: [
      { posicion: 1, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a10"), idDelegacion: 'FRA', tiempoRecord: '45:30' },
      { posicion: 2, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a14"), idDelegacion: 'ITA', tiempoRecord: '46:15' }
    ]
  },
  {
    nombreEvento: 'Fase de Grupos Fútbol',
    disciplina: 'Fútbol',
    fecha: new Date('2025-08-08T18:00:00Z'),
    lugar: 'Estadio Principal',
    resultados: [
      { idDelegacion: 'BRA', marcador: 3 },
      { idDelegacion: 'GER', marcador: 1 }
    ]
  },
  {
    nombreEvento: 'Final Esgrima Sable Masculino',
    disciplina: 'Esgrima',
    fecha: new Date('2025-08-13T16:00:00Z'),
    lugar: 'Pabellón de Esgrima',
    resultados: [
      { posicion: 1, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a14"), idDelegacion: 'ITA', tiempoRecord: null, medalla: 'oro' },
      { posicion: 2, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a09"), idDelegacion: 'MEX', tiempoRecord: null, medalla: 'plata' },
      { posicion: 3, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a10"), idDelegacion: 'FRA', tiempoRecord: null, medalla: 'bronce' }
    ]
  },
  {
    nombreEvento: 'Eliminatorias Tiro con Arco',
    disciplina: 'Tiro con arco',
    fecha: new Date('2025-08-09T09:00:00Z'),
    lugar: 'Campo de Tiro',
    resultados: [
      { posicion: 1, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a15"), idDelegacion: 'KOR', tiempoRecord: 120, medalla: 'oro' },
      { posicion: 2, idAtleta: ObjectId("60d5ec49b14c3a2f8c5b2a01"), idDelegacion: 'JPN', tiempoRecord: 118, medalla: 'plata' }
    ]
  },
];
db.competencias.insertMany(competenciasData);