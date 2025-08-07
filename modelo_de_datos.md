# 📊 Modelo de Datos para el Torneo

## ✨ Introducción

Para este proyecto, hemos optado por **MongoDB** 🍃, una base de datos NoSQL, por su **flexibilidad** y su capacidad de manejar esquemas de datos dinámicos. Esto nos permite adaptarnos rápidamente a cualquier cambio en la información del torneo, desde la adición de una nueva disciplina hasta la implementación de un nuevo tipo de premiación.

El modelo está organizado en tres colecciones clave que representan el corazón del torneo: `delegaciones`, `atletas` y `competencias`.

---

## 📝 Colecciones y Campos

### 1. Colección: `delegaciones` 🌍

Aquí guardamos los datos de cada país participante. Es nuestra colección de "padre" para la información geográfica y el rendimiento general.

-   `_id`: `ObjectId` - El identificador único de MongoDB.
-   `nombrePais`: `String` - El nombre del país (ej. "Japón").
-   `codigoPais`: `String` - El código de 3 letras que usaremos para referenciar el país (ej. "JPN").
-   `continente`: `String` - El continente (ej. "Europa").
-   `medallero`: `Object` - Un subdocumento que lleva la cuenta de las medallas.
    -   `oro`: `Number` 🥇
    -   `plata`: `Number` 🥈
    -   `bronce`: `Number` 🥉

### 2. Colección: `atletas` 🏃‍♀️

Esta colección es el registro de cada deportista. Para mantener la información limpia, referenciamos al país del atleta usando el `codigoPais`.

-   `_id`: `ObjectId` - El identificador único del atleta.
-   `nombreCompleto`: `String` - Nombre y apellido del competidor.
-   `fechaNacimiento`: `Date` - Para calcular la edad y otros datos demográficos.
-   `genero`: `String` - "Masculino" o "Femenino".
-   `delegacion`: `String` - El `codigoPais` al que pertenece el atleta.
-   `disciplina`: `String` - El deporte en el que participa (ej. "Judo", "Natación").
-   `medallas`: `Array` de `String` - Un listado de las medallas ganadas.

### 3. Colección: `competencias` 🏅

Aquí se detallan todos los eventos. Dentro de cada competencia, anidamos los resultados, lo que nos permite acceder a toda la información de un evento con una sola consulta.

-   `_id`: `ObjectId` - El identificador único de la competencia.
-   `nombreEvento`: `String` - Un título descriptivo (ej. "Final 100m Estilo Libre").
-   `disciplina`: `String` - El deporte del evento.
-   `fecha`: `Date` - La fecha y hora exacta del evento.
-   `lugar`: `String` - El lugar de la competencia (ej. "Piscina Olímpica A").
-   `resultados`: `Array` de `Object` - Un array con los resultados de los participantes.
    -   `posicion`: `Number` - El puesto del atleta.
    -   `idAtleta`: `ObjectId` - La referencia al atleta.
    -   `idDelegacion`: `String` - La referencia a la delegación del atleta.
    -   `tiempoRecord`: `Mixed` - El tiempo, puntaje o marca lograda.
    -   `medalla`: `String` (Opcional) - El tipo de medalla si la ganó.

---

## 🎯 Justificación del Modelo

-   **Datos agrupados:** El uso de **subdocumentos** (como en `medallero` y `resultados`) nos permite mantener información estrechamente relacionada en un solo lugar. Esto es perfecto para consultas que necesitan todos los datos de un evento a la vez, como ver la tabla completa de resultados de una final.
-   **Flexibilidad:** El modelo noSQL permite que cada documento en la misma colección tenga una estructura ligeramente diferente, lo que es ideal para datos deportivos donde algunas disciplinas pueden tener un campo extra, como "peso" en boxeo o "equipo" en fútbol, sin afectar a las demás.
-   **Referencias simples:** La referencia cruzada entre colecciones se hace de forma sencilla y eficiente usando el `codigoPais` o `ObjectId`, manteniendo los datos consistentes sin las rigideces de un modelo relacional.