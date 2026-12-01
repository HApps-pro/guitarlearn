/* data-extra.js · ruta de aprendizaje y solos de estudio (originales) */
(function (G) {
  'use strict';

  /* ---------- ruta de aprendizaje ----------
     Nada se bloquea: es un orden recomendado. Cada paso se marca a mano; "repasar" abre un mini reto de práctica. */
  G.RUTA = [
    { id: 'e1', t: 'Primeros pasos', d: 'Afinar, entender las notas y tocar tu primera canción sencilla.', steps: [
      { id: 'afinar', t: 'Afina tu guitarra', d: 'Una guitarra desafinada hace que todo suene mal. Aprende las seis cuerdas y afínalas de oído con las notas de referencia.', go: ['/practica/herram', 'Cuerdas de referencia'] },
      { id: 'notas', t: 'Notas, tonos y semitonos', d: 'El alfabeto de la música: las 12 notas y cómo se ven en el mástil.', go: ['/teoria/notas', 'Abrir lección'], rev: 'notas' },
      { id: 'abiertos', t: 'Tus primeros acordes abiertos', d: 'Em, Am, C, G y D: con estos cinco ya puedes tocar cientos de canciones.', go: ['/acordes', 'Ver acordes'] },
      { id: 'balada', t: 'Un ritmo para empezar', d: 'La balada pop: abajo, abajo-arriba, arriba, abajo-arriba. El rasgueo más usado.', go: ['/ritmos/balada-pop', 'Abrir ritmo'] },
      { id: 'primera', t: 'Tu primera progresión', d: 'I – IV – V: los tres acordes básicos con los que se escribió medio mundo.', go: ['/prog/i-iv-v', 'Tocar progresión'] }
    ] },
    { id: 'e2', t: 'Acordes y tonalidad', d: 'Entiende por qué suenan bien juntos y cámbialos de tono.', steps: [
      { id: 'intervalos', t: 'Intervalos', d: 'La distancia entre dos notas: la base de escalas y acordes.', go: ['/teoria/intervalos', 'Abrir lección'], rev: 'intervalos' },
      { id: 'mayor', t: 'La escala mayor', d: 'Cómo se forma y qué acordes salen de ella.', go: ['/teoria/mayor', 'Abrir lección'] },
      { id: 'grados', t: 'Grados y funciones', d: 'Para qué sirve cada acorde dentro de una tonalidad: reposo, alejarse y tensión.', go: ['/teoria/grados', 'Abrir lección'], rev: 'funcion' },
      { id: 'tonalidad', t: 'Los acordes de tu tonalidad', d: 'Los siete acordes que salen de una escala, con su número.', go: ['/acordes/tonalidad', 'Ver'], rev: 'grados' },
      { id: 'progs12', t: 'Progresiones básicas', d: 'Las progresiones de nivel 1 y 2, completas y en cualquier tono.', go: ['/prog', 'Abrir progresiones'] },
      { id: 'cejilla', t: 'Cambia de tono con cejilla', d: 'Transporta una canción a tu voz y descubre en qué traste poner la cejilla.', go: ['/cejilla', 'Abrir herramienta'] }
    ] },
    { id: 'e3', t: 'Más color en tus acordes', d: 'Séptimas, novenas y suspendidos: qué suenan y cuándo usarlos.', steps: [
      { id: 'forman', t: 'Cómo se forman los acordes', d: 'Apilar terceras: tríadas y séptimas.', go: ['/teoria/acordes', 'Abrir lección'] },
      { id: 'cuando', t: 'Cuándo usar cada tipo de acorde', d: 'Sus4, add9, maj7, 9, m6 y más: con una demostración “antes y después” para oír la diferencia.', go: ['/acordes/cuando', 'Abrir guía'], rev: 'usos' },
      { id: 'oido', t: 'Entrena el oído', d: 'Reconoce acordes mayores, menores, séptimas y disminuidos.', go: ['/practica/oido', 'Practicar'], rev: 'oido' },
      { id: 'progs3', t: 'Progresiones con séptimas', d: 'Nivel 3: ii–V–I, blues y progresiones con acordes de color.', go: ['/prog', 'Abrir progresiones'] }
    ] },
    { id: 'e4', t: 'Ritmo y estilos', d: 'Del pop al pasillo, el sanjuanito, la cumbia y el huayño.', steps: [
      { id: 'rock', t: 'Rock y balada', d: 'Corcheas parejas, palm mute y la balada clásica en 6/8.', go: ['/ritmos/rock', 'Abrir ritmo'] },
      { id: 'pasillo', t: 'Pasillo y vals', d: 'El ritmo ternario (3/4): bajos y rasgueo.', go: ['/ritmos/pasillo', 'Abrir ritmo'] },
      { id: 'sanjuanito', t: 'Sanjuanito y albazo', d: 'Dos ritmos de la sierra ecuatoriana: uno binario y otro en 6/8 con síncopa.', go: ['/ritmos/sanjuanito', 'Abrir ritmo'] },
      { id: 'huayno', t: 'Huayño y cueca', d: 'Dos ritmos del altiplano: la célula del huayño y la hemiola de la cueca.', go: ['/ritmos/huayno', 'Abrir ritmo'] },
      { id: 'crear', t: 'Crea tu propio ritmo', d: 'Si el tuyo es distinto, edítalo casilla por casilla y guárdalo.', go: ['/ritmos/crear', 'Abrir editor'] }
    ] },
    { id: 'e5', t: 'Escalas y mástil', d: 'Aprovecha todo el mástil: posiciones, patrones y arpegios.', steps: [
      { id: 'menor', t: 'Las escalas menores', d: 'Natural, armónica y melódica.', go: ['/teoria/menor', 'Abrir lección'] },
      { id: 'pent', t: 'Pentatónicas y blues', d: 'Las escalas de solos: cinco notas que casi nunca desafinan.', go: ['/teoria/pent', 'Abrir lección'] },
      { id: 'pos', t: 'Posiciones de la escala', d: 'Cada escala tiene entre 5 y 7 posiciones en el mástil.', go: ['/mastil/escalas', 'Abrir mástil'] },
      { id: 'terceras', t: 'Escalas en terceras, cuartas y más', d: 'Patrones que dan velocidad y variedad a tus solos.', go: ['/mastil/escalas', 'Practicar'] },
      { id: 'union', t: 'Unir escalas y posiciones', d: 'Enlaza todas las posiciones y forma una escala a partir de otra.', go: ['/teoria/union', 'Abrir lección'] },
      { id: 'arpegios', t: 'Arpegios', d: 'Las notas del acorde tocadas una por una.', go: ['/mastil/arpegios', 'Abrir arpegios'] },
      { id: 'requinto', t: 'Figuras de requinto', d: 'Tríadas en cuerdas vecinas para adornar progresiones.', go: ['/mastil/requinto', 'Abrir requinto'] }
    ] },
    { id: 'e6', t: 'Tus primeros solos', d: 'Solos originales de estudio, con tablatura, para aplicar lo aprendido.', steps: [
      { id: 's1', t: 'Primer solo: pentatónica', d: 'Cuatro compases en La menor pentatónica, sin técnicas difíciles.', go: ['/mastil/solos/primer-solo', 'Abrir solo'] },
      { id: 's2', t: 'Blues de 12 compases', d: 'El esquema más famoso de la guitarra, con licks para cada acorde.', go: ['/mastil/solos/blues-la', 'Abrir solo'] },
      { id: 's3', t: 'Pentatónica mayor', d: 'Un solo alegre en Sol mayor, al estilo country y pop.', go: ['/mastil/solos/penta-mayor', 'Abrir solo'] },
      { id: 's4', t: 'Balada con bends', d: 'Notas largas, bends y vibrato: expresividad.', go: ['/mastil/solos/balada', 'Abrir solo'] },
      { id: 's5', t: 'Solo en terceras', d: 'Dos voces a la vez sobre una progresión larga, al estilo de las guitarras armonizadas.', go: ['/mastil/solos/terceras', 'Abrir solo'] }
    ] },
    { id: 'e7', t: 'Avanzado', d: 'Modos, círculo de quintas y armonía de jazz.', steps: [
      { id: 'modos', t: 'Los modos', d: 'La misma escala con otro punto de partida.', go: ['/teoria/modos', 'Abrir lección'] },
      { id: 'circulo', t: 'Círculo de quintas', d: 'El mapa que ordena todas las tonalidades.', go: ['/teoria/circulo', 'Abrir lección'] },
      { id: 'jazz', t: 'Progresiones de jazz', d: 'Nivel 4: dominantes secundarias, sustituciones y más.', go: ['/prog', 'Abrir progresiones'] }
    ] }
  ];

  /* ---------- solos de estudio ----------
     Sintaxis de cada nota (separadas por espacios): <cuerda><traste>,<duración en tiempos>[,<técnica>]
     cuerdas: e B G D A E (e = la más aguda). Dos notas a la vez: G4+B3,1. Silencio: r,1.
     técnicas: h martillo · p jalón · / deslizar · b bend (curva) · v vibrato. */
  G.SOLOS = [
    { id: 'primer-solo', n: 'Primer solo: La menor pentatónica', lv: 1, key: 9, mode: 'm', scale: 'pentm', bpm: 76, chords: ['i', 'iv', 'i', 'V7'],
      d: 'Cuatro compases con las notas de la caja 1 de la pentatónica menor. Solo hay notas sueltas, sin técnicas, para que te enfoques en el pulso y el sonido.',
      learn: ['La escala: pentatónica menor de La, posición 1 (traste 5).', 'Cada compás tiene cuatro tiempos y una nota por tiempo.', 'En el último compás (E7) la melodía termina en La, la nota “de casa”.'],
      bars: ['e8,1 e5,1 B8,1 B5,1', 'G7,1 D7,1 D5,1 D7,1', 'e5,1 B8,1 B5,1 G5,1', 'B8,1 B5,1 e5,2'] },
    { id: 'blues-la', n: 'Blues de 12 compases en La', lv: 2, key: 9, mode: 'M', scale: 'blues', bpm: 84, chords: ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'],
      d: 'El esquema que más se toca en guitarra: 12 compases con tres acordes. Cada acorde tiene su pequeña frase y todo se resuelve con una escalerita cromática.',
      learn: ['Escala de blues de La: La, Do, Re, Mib, Mi, Sol (la Mib es la “nota azul”).', 'La subida cromática Do – Re – Mib – Mi es la marca del blues.', 'Cuando cambia el acorde, cambia la frase: escucha cómo encaja.'],
      bars: ['G5,.5 G7,.5 G8,.5 G9,.5 B5,1,b e5,1', 'G5,.5 G7,.5 G8,.5 G9,.5 B5,1,b e5,1', 'G5,.5 G7,.5 G8,.5 G9,.5 B5,1,b e5,1', 'B8,1 B5,1 e8,1 e5,1',
             'A5,1 D7,1 G7,1 G5,1', 'A5,1 D7,1 G7,1 G5,1', 'G5,.5 G7,.5 G8,.5 G9,.5 B5,1,b e5,1', 'B8,1 B5,1 e8,1 e5,1',
             'A7,2 A5,1 A7,1', 'A5,1 D7,1 G7,1 G5,1', 'G5,.5 G7,.5 G8,.5 G9,.5 B5,1,b e5,1', 'A7,1 A5,1 A7,2'] },
    { id: 'penta-mayor', n: 'Pentatónica mayor en Sol', lv: 1, key: 7, mode: 'M', scale: 'pentM', bpm: 92, chords: ['I', 'IV', 'I', 'V'],
      d: 'Un solo alegre y soleado sobre G – C – G – D. La pentatónica mayor suena más dulce que la menor y es la favorita del country y el pop.',
      learn: ['Escala: Sol, La, Si, Re, Mi (Sol pentatónica mayor).', 'Los martillos (h) suben una nota sin volver a pulsar la cuerda.', 'Termina sobre Re (el V): suena a pregunta que se contesta con el siguiente compás.'],
      bars: ['B3,1 G0,.5 G2,.5 G2,1,h G4,1', 'e3,1 B3,.5 B0,.5 B3,1 G0,1', 'G0,.5 G2,.5 G4,.5 G2,.5 B0,1 G0,1', 'D5,.5 D2,.5 D0,1 G0,2'] },
    { id: 'balada', n: 'Balada con bends en Mi menor', lv: 2, key: 4, mode: 'm', scale: 'pentm', bpm: 66, chords: ['i', 'VI', 'III', 'VII'],
      d: 'Notas largas y con alma sobre Em – C – G – D. Aquí cuenta más cómo suena cada nota que la cantidad de notas.',
      learn: ['Escala: pentatónica menor de Mi (más la 6ª, Do, que luce sobre el acorde de C).', 'Bend (b): empuja la cuerda hacia arriba hasta llegar a la altura de la nota siguiente.', 'Vibrato (v): mueve la nota ligeramente con el dedo para que “cante”.'],
      bars: ['e7,2,b e5,1 e3,1', 'e8,2,v e7,1 e5,1', 'e3,1 e5,1 e7,2,b', 'e5,1 e3,1 e0,2,v'] },
    { id: 'terceras', n: 'Solo en terceras sobre Si menor', lv: 3, key: 11, mode: 'm', scale: 'menor', bpm: 72, chords: ['i', 'V7', 'VII', 'IV', 'VI', 'III', 'iv', 'V7'],
      d: 'Dos voces tocando a la vez, separadas por una tercera: es el recurso de las guitarras armonizadas. Esta es una melodía original que recorre una progresión larga de ocho compases.',
      learn: ['Cada pareja de notas está en las cuerdas 3ª y 2ª (Sol y Si).', 'Alterna terceras mayores (mismo traste) y menores (un traste menos en la cuerda aguda).', 'Los acordes de la progresión son tus guías: elige la pareja que contiene notas del acorde.'],
      bars: ['G4+B3,1 G7+B7,1 G4+B3,1 G6+B5,1', 'G6+B5,2 G6+B5,1 B7,1', 'G2+B2,1 G6+B5,1 G2+B2,1 G4+B3,1', 'G4+B3,2 G6+B5,2',
             'G12+B12,1 G4+B3,1 G12+B12,2', 'G7+B7,1 G11+B10,1 G7+B7,2', 'G9+B8,1 G12+B12,1 G9+B8,2', 'G6+B5,2 B7,2'] }
  ];

  /* parser: convierte la sintaxis a columnas {n:[{s,f,t}], d} */
  const SM = { e: 5, B: 4, G: 3, D: 2, A: 1, E: 0 };
  G.parseSolo = solo => {
    const cols = []; let beat = 0;
    solo.bars.forEach((bar, bi) => {
      bar.split(/\s+/).forEach((tok, ti) => {
        const [what, dur, tech] = tok.split(','), d = parseFloat(dur);
        const n = what === 'r' ? [] : what.split('+').map(x => ({ s: SM[x[0]], f: parseInt(x.slice(1), 10), t: tech || '' }));
        cols.push({ n, d, beat, bar: ti === 0 && bi > 0, bi });
        beat += d;
      });
    });
    return { cols, beats: beat };
  };
})(self.G = self.G || {});
