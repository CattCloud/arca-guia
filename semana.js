/* Rutina de la semana. Para cambiar de semana se edita solo este archivo.
   Fuente: sistemas-habitos/entrenamiento/rutinas/2026-11-30-semana.md
   desde: lunes de la semana (AAAA-MM-DD).
   Cada ejercicio puede llevar: corto (nombre del botón cuando se turnan) y video: ['nombre-base', cantidad],
   que apunta a video/<nombre-base>-1.mp4 … -<cantidad>.mp4 (los genera img/herramientas/exportar-video.py). */
window.SEMANA = {
  desde: '2026-11-30',
  rotulo: '30 nov – 6 dic',
  lema: 'Si un día solo apareces y haces una parte, cuenta entero.',
  entrada: [
    { que: 'Trotadora', cuanto: '5 min' },
    { que: 'Bicicleta', cuanto: '3 min' }
  ],
  cierre: { que: 'Trote para cerrar', cuanto: '5 a 7 min' },
  nota: 'Los pesos son los de setiembre y sirven de referencia. Si hoy pide menos, se usa menos. Una cuarta estación solo si el día viene ligero.',
  dias: [
    {
      id: 'lunes', nombre: 'Lunes', altura: 400, casa: 'carneros',
      zonas: 'Empuje, bíceps y core', corto: 'Empuje y core',
      prueba: 'Las 3 series de press en banca',
      estaciones: [
        {
          titulo: 'Banca plana y mancuerna al lado', alterna: true,
          ejercicios: [
            { nombre: 'Press en banca plana con barra', corto: 'Press en banca', video: ['press-banca', 4], trabaja: 'Pecho medio, tríceps',
              series: ['Barra + 2.5 kg por lado × 12', 'Barra + 5 kg por lado × 12', 'Barra + 5 kg por lado × 12'] },
            { nombre: 'Curl martillo', video: ['curl-martillo', 2], trabaja: 'Bíceps', series: ['6 a 8 kg × 10 a 12'], repite: 3 }
          ],
          notas: ['El press es con barra, echado en la banca plana. El inclinado va el jueves.']
        },
        {
          titulo: 'Cruce de poleas, las dos torres',
          ejercicios: [
            { nombre: 'Cruce de poleas para pecho, poleas arriba', video: ['cruce-poleas', 7], trabaja: 'Pecho aislado, sin ayuda del tríceps',
              series: ['5 kg por lado × 12, para tantear', 'Peso de trabajo × 12', 'Peso de trabajo × 12'] }
          ],
          notas: ['Un pie va adelante, el torso apenas inclinado, y las manos bajan en arco hasta juntarse frente al ombligo con los codos un poco doblados.'],
          porDescubrir: 'Peso de trabajo: aún por descubrir.'
        },
        {
          titulo: 'Una banca libre y el piso al lado', alterna: true,
          ejercicios: [
            { nombre: 'Fondos en banca', video: ['fondos-banca', 2], trabaja: 'Tríceps y pecho bajo', series: ['8 repeticiones'], repite: 3 },
            { nombre: 'Plank', video: ['plank', 1], trabaja: 'Core', series: ['30 segundos'], repite: 3 }
          ],
          notas: ['En los fondos las manos van en el borde, los pies en el piso, y el cuerpo baja y sube.']
        }
      ]
    },
    {
      id: 'martes', nombre: 'Martes', altura: 900, casa: 'toro',
      zonas: 'Piernas A y jale', corto: 'Piernas y jale',
      prueba: 'Las 3 series de prensa',
      estaciones: [
        {
          titulo: 'Prensa inclinada a 45°',
          ejercicios: [
            { nombre: 'Prensa con posiciones dobles de pies', video: ['prensa', 3], trabaja: 'Cuádriceps, glúteo, femoral',
              detalle: '35 kg. 12 repeticiones de cada posición.',
              series: ['Centro y abajo', 'Arriba y abajo', 'Centro y arriba'] }
          ]
        },
        {
          titulo: 'Extensión de cuádriceps',
          ejercicios: [
            { nombre: 'Extensión con drop', video: ['extension-cuadriceps', 3], trabaja: 'Cuádriceps',
              detalle: 'Drop: al terminar las 12, bajas el peso y sigues.',
              series: ['25 kg × 12, luego 20 kg × 12', '30 kg × 12, luego 25 kg × 12', '30 kg × 12, luego 25 kg × 12'] }
          ]
        },
        {
          titulo: 'Máquina de jalones',
          ejercicios: [
            { nombre: 'Jalón al pecho', video: ['jalon-pecho', 5], trabaja: 'Espalda en anchura (dorsales), bíceps',
              series: ['Clásico 20 kg × 12', 'Clásico 25 kg × 12', 'Agarre cerrado 20 kg × 12'] }
          ],
          notas: ['Las dos primeras estaciones cargan las piernas. En esta las piernas descansan mientras la espalda jala.']
        }
      ]
    },
    {
      id: 'miercoles', nombre: 'Miércoles', altura: 1400, casa: 'discos',
      zonas: 'Velocidad, resistencia y abdomen', corto: 'Cuerda y abdomen',
      prueba: 'Las 8 vueltas de cuerda',
      aviso: 'Día corto.',
      estaciones: [
        {
          titulo: 'Un espacio libre',
          ejercicios: [
            { nombre: 'Salto de cuerda por intervalos', trabaja: 'Juego de pies, coordinación, resistencia y pantorrillas',
              como: '30 segundos saltando y 30 de descanso, 8 veces (8 minutos).' }
          ],
          notas: [
            'Si la cuerda se traba, sigues saltando hasta que suene el temporizador.',
            'Sin cuerda, los mismos saltos moviendo las muñecas como si girara.',
            'Cuando las 8 vueltas salgan cómodas, subes a 45 segundos saltando.'
          ]
        },
        {
          titulo: 'En el piso: climbers y plank lateral', alterna: true,
          ejercicios: [
            { nombre: 'Mountain climbers', trabaja: 'Abdomen y pulso', series: ['30 segundos'], repite: 3 },
            { nombre: 'Plank lateral', trabaja: 'Costados del abdomen', series: ['15 segundos por lado'], repite: 3 }
          ]
        },
        {
          titulo: 'En el piso: abdomen', alterna: true,
          ejercicios: [
            { nombre: 'Elevación de piernas echado', corto: 'Piernas echado', trabaja: 'Abdomen bajo', series: ['10 a 12'], repite: 3 },
            { nombre: 'Abdominal de bicicleta', corto: 'Bicicleta', trabaja: 'Abdomen completo', detalle: 'Echado en el piso, codo a rodilla contraria. No es la máquina.', series: ['30 segundos'], repite: 3 }
          ]
        }
      ]
    },
    {
      id: 'jueves', nombre: 'Jueves', altura: 1900, casa: 'brasero',
      zonas: 'Tren superior: empuje y jale', corto: 'Tren superior',
      prueba: 'Las 3 series de remo invertido',
      estaciones: [
        {
          titulo: 'Máquina Smith y el piso', alterna: true,
          ejercicios: [
            { nombre: 'Remo invertido', video: ['remo-invertido', 4], trabaja: 'Espalda, bíceps, core', series: ['8 a 12, barra a la altura de la cintura'], repite: 3 },
            { nombre: 'Flexiones', video: ['flexiones', 3], trabaja: 'Pecho, tríceps', series: ['8 a 12'], repite: 3 }
          ],
          notas: [
            'La altura de la barra es el peso: más baja, más horizontal el cuerpo y más cuesta.',
            'Cuenta en qué enganche queda (desde abajo) y usa siempre el mismo.',
            'Cuando salgan 12 cómodas en las tres series, baja un enganche.',
            'Cuerpo recto como una tabla, el pecho sube a la barra y la cadera no se cae.'
          ],
          porDescubrir: 'Enganche de la Smith: aún por fijar.'
        },
        {
          titulo: 'Banca inclinada',
          ejercicios: [
            { nombre: 'Press inclinado con barra', video: ['press-inclinado', 3], trabaja: 'Pecho superior, hombro frontal',
              series: ['Barra sola × 12', 'Barra + 2.5 kg por lado × 12', 'Barra + 2.5 kg por lado × 12'] }
          ]
        },
        {
          titulo: 'Remo T',
          ejercicios: [
            { nombre: 'Remo con apoyo al pecho: agarre clásico y agarre dorsales', corto: 'Remo T', video: ['remo-t', 3], trabaja: 'Espalda en grosor y dorsales',
              series: ['20 kg × 12 con cada agarre'], repite: 3 }
          ],
          notas: ['Los dos agarres van como prueba. Si los brazos llegan muy cargados, te quedas en uno.']
        }
      ]
    },
    {
      id: 'viernes', nombre: 'Viernes', altura: 2400, casa: 'leon',
      zonas: 'Piernas B, tríceps y hombro', corto: 'Piernas y hombro',
      prueba: 'Las 3 series de curl femoral',
      estaciones: [
        {
          titulo: 'Curl femoral acostado',
          ejercicios: [
            { nombre: 'Boca abajo, talones hacia el glúteo', video: ['curl-femoral', 3], trabaja: 'Femoral',
              series: ['Peso bajo × 12, para aprender', 'Peso de trabajo × 12', 'Peso de trabajo × 12'] }
          ],
          porDescubrir: 'Peso de trabajo: aún por descubrir.'
        },
        {
          titulo: 'Aductores y abductores',
          ejercicios: [
            { nombre: 'Primero aductores, luego abductores, cambiando el modo', video: ['aductores-abductores', 4], trabaja: 'Cara interna del muslo, cara externa y glúteo medio',
              detalle: 'Cada serie en los dos modos.',
              series: ['Peso bajo × 12', 'Peso de trabajo × 12', 'Peso de trabajo × 12'] }
          ],
          porDescubrir: 'Peso de trabajo: aún por descubrir.'
        },
        {
          titulo: 'Torre de polea', alterna: true,
          ejercicios: [
            { nombre: 'Tríceps con cuerda, arriba', corto: 'Tríceps cuerda', video: ['triceps-cuerda', 3], trabaja: 'Tríceps', series: ['20 kg × 12', '25 kg × 12', '25 kg × 12'] },
            { nombre: 'Elevación lateral con estribo, abajo', corto: 'Elevación lateral', video: ['elevacion-lateral', 5], trabaja: 'Hombro lateral', series: ['5 kg × 12'], repite: 3 }
          ]
        },
        {
          titulo: 'Pantorrillera sentada', opcional: true,
          ejercicios: [
            { nombre: 'Pantorrillas', trabaja: 'Pantorrillas', series: ['15 repeticiones'], repite: 3 }
          ]
        }
      ],
      notas: ['El peso de trabajo es el que deja completar las 12 con buena forma y hace que las últimas 2 o 3 cuesten. Cuando lo descubras, anótalo en la rutina.']
    },
    {
      id: 'sabado', nombre: 'Sábado', altura: 2700, casa: 'olivo',
      zonas: 'Libre: caminata o descanso', corto: 'Libre',
      prueba: 'La caminata de 15 a 20 minutos',
      libre: true,
      unico: { pestana: 'Caminata', antes: 'Caminata', grande: '15 a 20 min', nota: 'O descanso. Las dos cosas valen.' }
    },
    {
      id: 'domingo', nombre: 'Domingo', altura: 2918, casa: 'columna',
      zonas: 'Descanso', corto: 'Descanso',
      descanso: true, opcional: true,
      unico: { pestana: 'Descanso', antes: 'Cumbre', grande: 'Descanso', nota: 'Aquí no hay prueba. Si te sale algo ligero, anótalo con el laurel. Reanudas el lunes, desde abajo.' }
    }
  ]
};
