/* data.js · contenido: calidades de acorde, funciones, progresiones, cuaderno y lecciones */
(function (G) {
  'use strict';

  /* ---------- para qué sirve cada tipo de acorde ---------- */
  G.QINFO = {
    M:    { f: '1 – 3 – 5',       feel: 'Estable, abierto, luminoso',        use: 'Es el acorde de reposo (I) de una tonalidad mayor y la base de casi cualquier canción. También sirve como IV y como V.' },
    m:    { f: '1 – ♭3 – 5',      feel: 'Más serio, íntimo o melancólico',   use: 'Es el acorde de reposo (i) en tonalidad menor. En tonalidad mayor aparece como ii, iii y vi, dando matices más suaves.' },
    '7':  { f: '1 – 3 – 5 – ♭7',  feel: 'Tensión que pide resolver',         use: 'El V7 empuja con fuerza hacia el I (DO ← SOL7). Es el acorde de la cadencia y la base del blues, donde todos los acordes son séptimas.' },
    m7:   { f: '1 – ♭3 – 5 – ♭7', feel: 'Suave, cálido, “jazzero”',          use: 'Es el ii7 de la cadencia ii–V–I. Suaviza el acorde menor y se usa mucho en baladas, soul y jazz.' },
    M7:   { f: '1 – 3 – 5 – 7',   feel: 'Elegante, soñador',                 use: 'Reposo con más color en jazz, bossa y baladas. Reemplaza al I o al IV cuando buscas un sonido refinado.' },
    dim:  { f: '1 – ♭3 – ♭5',     feel: 'Inestable, tenso',                  use: 'Es el vii° de la escala mayor. Sirve de paso entre dos acordes y empuja al reposo; no se usa para quedarse.' },
    m7b5: { f: '1 – ♭3 – ♭5 – ♭7', feel: 'Oscuro, de preparación',           use: 'Es el ii° de las tonalidades menores: antecede al V7 (iiø–V7–i). También se llama semidisminuido.' },
    dim7: { f: '1 – ♭3 – ♭5 – 𝄫7', feel: 'Dramático, simétrico',             use: 'Acorde de paso muy expresivo: conecta dos acordes con un movimiento cromático (por ejemplo DO → DO#° → re).' },
    sus4: { f: '1 – 4 – 5',       feel: 'Suspendido, pide resolver',         use: 'Sustituye a la tercera por la cuarta; luego suele volver al acorde normal (Asus4 → A). Da aire en la intro o el estribillo.' },
    sus2: { f: '1 – 2 – 5',       feel: 'Abierto, ambiguo',                  use: 'Ni mayor ni menor porque no tiene tercera. Sirve para acompañar sin decidir el color y suena muy bien en guitarra.' },
    aug:  { f: '1 – 3 – ♯5',      feel: 'Misterioso, en suspenso',           use: 'Aparece como acorde de paso o para crear expectativa antes de resolver; es poco frecuente.' },
    '6':  { f: '1 – 3 – 5 – 6',   feel: 'Dulce, antiguo, tranquilo',         use: 'Alternativa al mayor para cerrar una canción con un sonido más cálido (típico del swing y el bolero).' },
    add9: { f: '1 – 3 – 5 – 9',   feel: 'Brillante, moderno',                use: 'Un mayor con la nota 9 añadida. Muy usado en pop y balada para dar amplitud sin la 7ª.' },
    '5':  { f: '1 – 5',           feel: 'Potente y neutro (sin tercera)',    use: 'Acorde de potencia (power chord). Al no tener tercera no es mayor ni menor: suena firme con distorsión y sirve sobre cualquier tonalidad.' },
    m6:   { f: '1 – ♭3 – 5 – 6',  feel: 'Nostálgico, de bolero y tango',     use: 'Un menor con la sexta mayor. Es la forma clásica de cerrar una canción en menor (i6) y de dar un color antiguo, elegante y triste.' },
    '9':  { f: '1 – 3 – 5 – ♭7 – 9', feel: 'Funky, bluesero, con groove',    use: 'Un dominante (7) con más color. Se usa en lugar del acorde 7 en blues, funk, soul y rock cuando quieres un sonido más lleno y rítmico.' },
    M9:   { f: '1 – 3 – 5 – 7 – 9', feel: 'Lujoso, cálido, “neo-soul”',      use: 'Un maj7 con la novena. Es el acorde de reposo de baladas modernas, jazz y bossa: más rico que el mayor sencillo.' },
    m9:   { f: '1 – ♭3 – 5 – ♭7 – 9', feel: 'Suave, melancólico y sofisticado', use: 'Un m7 con la novena. Se usa como i o como ii en baladas, soul y jazz cuando el m7 suena demasiado “plano”.' },
    '7sus4': { f: '1 – 4 – 5 – ♭7', feel: 'Suspendido y bluesero',           use: 'Un dominante sin tercera: suena abierto y espera. Antes de un V7 (G7sus4 → G7) crea una pequeña tensión que se suelta al resolver.' },
    madd9: { f: '1 – ♭3 – 5 – 9',  feel: 'Íntimo, cinematográfico',          use: 'Menor con la novena añadida, sin séptima. Muy usado en baladas y rock suave para darle profundidad al acorde de reposo menor.' },
    '7#9': { f: '1 – 3 – 5 – ♭7 – ♯9', feel: 'Sucio, agresivo, de rock y blues', use: 'El “acorde de Hendrix”: dominante muy tenso. Se usa como I7 o V7 en blues-rock y funk para un sonido áspero y con garra.' }
  };
  /* cuándo usar cada acorde: situaciones reales + una demostración "antes / después" (en tonalidad de Do o do) */
  G.QUSE = {
    M: { when: ['Como I (reposo): al inicio y al final de la canción.', 'Como IV o V: para alejarte o crear tensión, siempre dentro de la misma tonalidad.', 'Es el acorde que cualquier otro “quiere ser” cuando termina la frase.'], demo: null },
    m: { when: ['Como i en tonalidad menor: el reposo triste.', 'Como ii, iii o vi en mayor: acordes suaves que dan matiz entre los mayores.', 'Cuando quieres bajar la energía antes de volver a subir al estribillo.'], demo: null },
    '7': { when: ['Como V7: antes del I para que la resolución se sienta inevitable.', 'En el blues: I7 – IV7 – V7 (todos son séptimas, es su sonido típico).', 'Como dominante secundario: DO7 antes de FA, SOL7 antes de DO, etc.'], demo: { mode: 'M', plain: ['I', 'IV', 'V', 'I'], rich: ['I', 'IV', 'V7', 'I'], why: 'El V7 añade la nota ♭7, que “tira” hacia el I: la resolución final suena mucho más convincente.' } },
    m7: { when: ['Como ii7 antes de un V7: el famoso ii–V–I.', 'Como vi7 o iii7 para suavizar una progresión pop.', 'En baladas, soul y bossa casi siempre se prefiere m7 al menor simple.'], demo: { mode: 'M', plain: ['ii', 'V', 'I'], rich: ['ii7', 'V7', 'Imaj7'], why: 'ii7 – V7 – Imaj7 es la cadencia más usada del jazz y la balada elegante.' } },
    M7: { when: ['Como I o IV cuando quieres reposo con color (bossa, balada, jazz).', 'No lo uses como V: el maj7 suena a “llegada”, no a tensión.', 'Alterna Imaj7 – IVmaj7 para un vaivén suave y soñador.'], demo: { mode: 'M', plain: ['I', 'IV', 'I', 'IV'], rich: ['Imaj7', 'IVmaj7', 'Imaj7', 'IVmaj7'], why: 'La 7ª mayor suaviza el acorde y lo vuelve más sofisticado, sin cambiar su función.' } },
    dim: { when: ['Como acorde de paso entre dos acordes: DO – DO#° – re.', 'Como vii° antes del I (sustituye al V).', 'Nunca para quedarse: es tensión pura que pide moverse.'], demo: { mode: 'M', plain: ['I', 'ii', 'iii'], rich: ['I', '#i°', 'ii', 'iii'], why: 'El disminuido une dos acordes con un ascenso cromático y hace que el cambio sea más fluido.' } },
    m7b5: { when: ['Como iiø en tonalidad menor, antes del V7: iiø – V7 – i.', 'Es el vii de la escala mayor (si semidisminuido en Do).', 'Da sabor oscuro y preparatorio en jazz y bossa.'], demo: { mode: 'm', plain: ['iv', 'V7', 'i'], rich: ['iiø', 'V7', 'i'], why: 'El iiø prepara el V7 con un color más oscuro que el iv: es la cadencia menor del jazz.' } },
    dim7: { when: ['Como acorde de paso cromático entre dos grados (I – #i°7 – ii).', 'En tangos, boleros y música clásica para crear dramatismo.', 'Resuelve casi siempre medio tono hacia arriba.'], demo: { mode: 'M', plain: ['I', 'ii7', 'V7'], rich: ['I', '#i°7', 'ii7', 'V7'], why: 'El dim7 es simétrico: se puede tocar igual cada 3 trastes y conecta casi cualquier acorde con el siguiente.' } },
    sus4: { when: ['Antes del mismo acorde mayor: Dsus4 → D (retrasa la resolución).', 'En intros y estribillos para dar aire sin definir.', 'Como Vsus4 → V antes de volver al I.'], demo: { mode: 'M', plain: ['I', 'V', 'I'], rich: ['I', 'Vsus4', 'V', 'I'], why: 'La cuarta “suspende” la tercera un instante: al soltarla sientes el alivio de la resolución.' } },
    sus2: { when: ['Cuando quieres un acorde abierto, ni mayor ni menor.', 'Para acompañar con arpegios en pop y folk: suena grande sin ser pesado.', 'Sustituye al acorde mayor o menor en las secciones suaves.'], demo: { mode: 'M', plain: ['I', 'V', 'vi', 'IV'], rich: ['Isus2', 'Vsus2', 'vi', 'IVsus2'], why: 'Al quitar la tercera, el acorde pierde carácter mayor/menor y gana espacio y aire.' } },
    aug: { when: ['Como paso cromático: DO → DO+ → FA o DO → DO+ → la.', 'Para crear suspenso antes de resolver.', 'Poco frecuente: úsalo como adorno, no como base.'], demo: { mode: 'M', plain: ['I', 'IV'], rich: ['I', 'I+', 'IV'], why: 'El aumentado sube la quinta medio tono y “empuja” hacia el acorde siguiente.' } },
    '6': { when: ['Como acorde final: cerrar con I6 en lugar del I da un cierre dulce.', 'En boleros, swing y baladas antiguas.', 'Sustituye al mayor cuando quieres un reposo tranquilo.'], demo: { mode: 'M', plain: ['I', 'IV', 'V', 'I'], rich: ['I', 'IV', 'V', 'I6'], why: 'La sexta añade calidez al acorde final y suena a cierre clásico.' } },
    add9: { when: ['Para dar brillo moderno al I o al IV en pop y baladas.', 'Con arpegios: la 9ª cuelga arriba y suena abierta.', 'Es el sonido de muchos estribillos de pop-rock: Cadd9 en lugar de C.'], demo: { mode: 'M', plain: ['I', 'IV', 'I', 'V'], rich: ['Iadd9', 'IVadd9', 'Iadd9', 'V'], why: 'La novena añadida no cambia la función del acorde: solo lo vuelve más amplio y brillante.' } },
    '5': { when: ['En rock, punk y metal con distorsión: la tercera ensucia, la quinta suena limpia.', 'Cuando la canción no necesita decidir si es mayor o menor.', 'Para riffs rítmicos con palm mute.'], demo: { mode: 'M', plain: ['I', 'IV', 'V'], rich: ['I5', 'IV5', 'V5'], why: 'Sin tercera, cada acorde es solo raíz y quinta: potente, simple y muy rítmico.' } },
    m6: { when: ['Como cierre del i en tonalidad menor: i6.', 'En bolero, tango y música latina para un tono elegante.', 'Sustituye al acorde menor simple en finales.'], demo: { mode: 'm', plain: ['i', 'iv', 'V7', 'i'], rich: ['i', 'iv', 'V7', 'i6'], why: 'La sexta mayor sobre un acorde menor da un cierre nostálgico y elegante, muy latino.' } },
    '9': { when: ['En lugar del 7 en blues, funk y soul: I9 – IV9.', 'Para darle groove y cuerpo a un acorde dominante.', 'Evítalo si buscas máxima tensión en la cadencia final: usa V7 simple.'], demo: { mode: 'M', plain: ['I7', 'IV7'], rich: ['I9', 'IV9'], why: 'La novena añade color y suavidad al dominante: más “groove” y menos “tensión de cadencia”.' } },
    M9: { when: ['Como I o IV cuando buscas un reposo lujoso (neo-soul, jazz, balada).', 'En el acorde final de una canción suave.', 'No para el estribillo si buscas energía: es un acorde de ambiente.'], demo: { mode: 'M', plain: ['I', 'IV', 'I', 'IV'], rich: ['Imaj9', 'IVmaj9', 'Imaj9', 'IVmaj9'], why: 'Con la 7ª mayor y la 9ª, el acorde mayor pasa de “simple” a “sofisticado”.' } },
    m9: { when: ['Como i o ii en baladas, soul y jazz.', 'Cuando el m7 suena plano y quieres más color.', 'Muy usado en R&B y neo-soul.'], demo: { mode: 'm', plain: ['i', 'iv', 'V7', 'i'], rich: ['i9', 'iv9', 'V7', 'i9'], why: 'La novena suaviza el acorde menor: menos “triste a secas”, más “melancólico y cálido”.' } },
    '7sus4': { when: ['Antes de un V7: G7sus4 → G7 → C.', 'En blues y funk, como acorde de color sin tercera.', 'Cuando quieres un dominante abierto, ni mayor ni tenso del todo.'], demo: { mode: 'M', plain: ['I', 'V7', 'I'], rich: ['I', 'V7sus4', 'V7', 'I'], why: 'Retrasa la tercera del V7 un instante, como un “suspiro” antes de la resolución.' } },
    madd9: { when: ['Como i en baladas y rock suave: Am(add9) en lugar de Am.', 'Con arpegios: la 9ª cuelga arriba sin definir la séptima.', 'Aporta profundidad y misterio al reposo menor.'], demo: { mode: 'm', plain: ['i', 'VI', 'III', 'VII'], rich: ['iadd9', 'VI', 'III', 'VII'], why: 'La novena añadida da un toque cinematográfico al acorde menor de reposo.' } },
    '7#9': { when: ['En blues-rock y funk como I7 o V7 con garra.', 'Para un sonido áspero y rítmico (el “acorde de Hendrix”).', 'No lo uses en baladas suaves: es agresivo.'], demo: { mode: 'M', plain: ['I7', 'IV7'], rich: ['I7#9', 'IV7'], why: 'La ♯9 convierte al dominante en algo sucio y de carácter: ideal para blues-rock y funk.' } }
  };
  G.FN = {
    T: { n: 'Tónica', c: 'Reposo. Aquí la música “llega a casa”.' },
    S: { n: 'Subdominante', c: 'Se aleja de casa con suavidad. Prepara el camino.' },
    D: { n: 'Dominante', c: 'Tensión. Pide volver a la tónica.' }
  };
  G.DEGTXT = {
    M: [
      'Tónica. El reposo; casi siempre empiezas y terminas aquí.',
      'Subdominante menor. Prepara la tensión; en ii–V–I funciona como “antesala” del V.',
      'Tónica débil (mediante). Suena parecida al I pero más tenue; une I con IV o vi.',
      'Subdominante. Se aleja de casa con calidez; la caída IV → I es el “amén”.',
      'Dominante. La tensión máxima; el V (mejor V7) tira hacia el I.',
      'Relativa menor. Comparte notas con el I, pero con ánimo más sentido; sirve como tónica alterna.',
      'Sensible. Tensión fuerte, parecida a V7; casi siempre resuelve al I.'
    ],
    m: [
      'Tónica menor. El reposo en tonalidad menor.',
      'Disminuido. Prepara la dominante; muchas veces se cambia por iv.',
      'Relativa mayor. Un rayo de luz dentro del menor; suena muy bien tras el i.',
      'Subdominante menor. Se aleja con tristeza; típico en cadencias i–iv–V7–i.',
      'Dominante natural. Suave. Si lo cambias por V mayor (o V7) tiene más tensión y resuelve mejor al i.',
      'Sexto grado. Amplio y emotivo; clave en las progresiones pop menores.',
      'Subtónica (♭VII). Abierto y rockero; el paso VII → i es la base de la progresión andaluza.'
    ]
  };

  /* ---------- progresiones: de las más básicas a las más complejas ---------- */
  G.LEVELS = [
    { n: 1, t: 'Básico',      d: 'Tres o cuatro acordes. Se aprenden en una tarde.' },
    { n: 2, t: 'Intermedio',  d: 'Más movimiento, relativos y séptimas simples.' },
    { n: 3, t: 'Avanzado',    d: 'Cadencias, dominantes secundarias y color.' },
    { n: 4, t: 'Complejo',    d: 'Jazz, sustituciones y armonía cromática.' }
  ];
  G.PROGS = [
    /* ----- nivel 1 ----- */
    { id: 'i-iv-v', lv: 1, mode: 'M', n: 'I – IV – V', t: ['I', 'IV', 'V', 'I'], bpm: 84, rep: 1,
      desc: 'Los tres acordes básicos: reposo (I), alejarse (IV) y tensión (V) para volver al reposo.',
      use: 'La base del folk, el rock and roll, el country y muchísima música popular latina.', ex: 'Es el esquema de “La Bamba”.' },
    { id: 'i-v', lv: 1, mode: 'M', n: 'I – V (vaivén)', t: ['I', 'V', 'I', 'V'], bpm: 80, rep: 1,
      desc: 'Dos acordes que se turnan: reposo y tensión suave.', use: 'Ideal para empezar a cambiar de acorde con ritmo. Muchas canciones infantiles y de campamento.', ex: '' },
    { id: 'i-iv', lv: 1, mode: 'M', n: 'I – IV (vaivén)', t: ['I', 'IV', 'I', 'IV'], bpm: 80, rep: 1,
      desc: 'Reposo y alejamiento, sin tensión fuerte.', use: 'Da un aire de himno o gospel; practica el cambio entre dos acordes vecinos en el círculo de quintas.', ex: '' },
    { id: 'i-vi-iv-v', lv: 1, mode: 'M', n: 'I – vi – IV – V', t: ['I', 'vi', 'IV', 'V'], bpm: 76, rep: 1,
      desc: 'La progresión de los años 50: baja a la relativa menor, se aleja y crea tensión.', use: 'Baladas románticas y doo-wop. Es la misma de tu cuaderno: DO – la – FA – SOL.', ex: '' },
    { id: 'i-v-vi-iv', lv: 1, mode: 'M', n: 'I – V – vi – IV', t: ['I', 'V', 'vi', 'IV'], bpm: 92, rep: 1,
      desc: 'La progresión pop por excelencia: brillante, un giro sentido (vi) y un regreso luminoso.', use: 'Cientos de canciones de pop y de alabanza usan este esquema; si aprendes una sola en todos los tonos, que sea esta.', ex: '' },
    { id: 'vi-iv-i-v', lv: 1, mode: 'M', n: 'vi – IV – I – V', t: ['vi', 'IV', 'I', 'V'], bpm: 88, rep: 1,
      desc: 'Los mismos cuatro acordes del pop pero empezando por el menor: suena más emotivo.', use: 'Cambia el color de una canción sin cambiar los acordes: solo dónde “empieza” el ciclo.', ex: '' },
    { id: 'm-i-iv-v', lv: 1, mode: 'm', n: 'i – iv – V7 – i', t: ['i', 'iv', 'V7', 'i'], bpm: 78, rep: 1,
      desc: 'La cadencia menor básica: el V7 mayor (con la sensible) tira con fuerza hacia el i.', use: 'Música de cantautor, tango y boleros. Es el patrón de tu cuaderno: mi – la – SI7 – mi.', ex: '' },
    { id: 'm-i-vi-vii', lv: 1, mode: 'm', n: 'i – VI – VII – i', t: ['i', 'VI', 'VII', 'i'], bpm: 88, rep: 1,
      desc: 'Sube de la tónica menor a dos acordes mayores y regresa: épico y fácil de tocar.', use: 'Rock, pop-rock y baladas. En mi menor: mi – DO – RE – mi.', ex: '' },
    /* ----- nivel 2 ----- */
    { id: 'i-iv-v-iv', lv: 2, mode: 'M', n: 'I – IV – V – IV', t: ['I', 'IV', 'V', 'IV'], bpm: 100, rep: 1,
      desc: 'En vez de volver al I, regresa al IV: queda “en el aire” y empuja al siguiente ciclo.', use: 'Clásico del rock de garaje y del soul.', ex: '' },
    { id: 'i-iii-iv-v', lv: 2, mode: 'M', n: 'I – iii – IV – V', t: ['I', 'iii', 'IV', 'V'], bpm: 84, rep: 1,
      desc: 'Una línea que sube por grados: DO – mi – FA – SOL.', use: 'Da sensación de ascenso. Buena para practicar el acorde de mi menor como tónica débil.', ex: '' },
    { id: 'pachelbel', lv: 2, mode: 'M', n: 'Canon de Pachelbel', t: ['I', 'V', 'vi', 'iii', 'IV', 'I', 'IV', 'V'], bpm: 72, rep: 1,
      desc: 'Ocho acordes que descienden y regresan. Cada acorde dura lo mismo.', use: 'Es el origen de muchas baladas y de la progresión del pop; ideal para arpegios.', ex: 'Del Canon en Re de Johann Pachelbel (tonalidad de Re mayor).' },
    { id: 'm-i-vii-vi-vii', lv: 2, mode: 'm', n: 'i – VII – VI – VII', t: ['i', 'VII', 'VI', 'VII'], bpm: 96, rep: 1,
      desc: 'Va y viene entre acordes mayores sobre la tónica menor: aire de rock épico.', use: 'Muy usada en rock y música de películas. En la menor: la – SOL – FA – SOL.', ex: '' },
    { id: 'm-i-vi-iii-vii', lv: 2, mode: 'm', n: 'i – VI – III – VII', t: ['i', 'VI', 'III', 'VII'], bpm: 90, rep: 1,
      desc: 'Es la progresión pop del mayor (I–V–vi–IV) “vista desde” el relativo menor.', use: 'En mi menor: mi – DO – SOL – RE. Comparte los mismos acordes que Sol mayor.', ex: '' },
    { id: 'turnaround', lv: 2, mode: 'M', n: 'I – vi – ii – V', t: ['I', 'vi', 'ii', 'V'], bpm: 92, rep: 1,
      desc: 'Recorrido por el círculo de quintas hacia la tónica (cada acorde cae una quinta).', use: 'Muy común para cerrar un tema o enlazar secciones. En Do: DO – la – re – SOL.', ex: '' },
    { id: 'blues12', lv: 2, mode: 'M', n: 'Blues de 12 compases', t: ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'], bpm: 96, rep: 1, bars: 1,
      desc: 'Un acorde por compás, todos séptimas dominantes. Se repite una y otra vez.', use: 'La forma más importante del blues, del rock and roll y del jazz. Cada acorde dura un compás de 4 tiempos.', ex: '' },
    /* ----- nivel 3 ----- */
    { id: 'ii-v-i', lv: 3, mode: 'M', n: 'ii – V – I (jazz)', t: ['ii7', 'V7', 'Imaj7', 'Imaj7'], bpm: 80, rep: 1, bars: 1,
      desc: 'La cadencia más importante del jazz: antesala (ii7), tensión (V7) y llegada (Imaj7).', use: 'Aprenderla en los 12 tonos abre el repertorio entero de estándares y bossa.', ex: '' },
    { id: 'turn7', lv: 3, mode: 'M', n: 'I – vi – ii – V con séptimas', t: ['Imaj7', 'vi7', 'ii7', 'V7'], bpm: 88, rep: 1,
      desc: 'El mismo giro de antes con séptimas: suena más cálido y “de club”.', use: 'Baladas, bossa y soul.', ex: '' },
    { id: 'andaluza', lv: 3, mode: 'm', n: 'Cadencia andaluza', t: ['i', 'VII', 'VI', 'V'], bpm: 100, rep: 1,
      desc: 'Una bajada por grados: la – SOL – FA – MI. El V mayor resuelve “hacia abajo” con carácter flamenco.', use: 'Flamenco, rock con aire español y muchísima música latina.', ex: '' },
    { id: 'm-circulo', lv: 3, mode: 'm', n: 'Círculo de quintas en menor', t: ['i', 'iv', 'VII', 'III', 'VI', 'ii°', 'V7', 'i'], bpm: 72, rep: 1,
      desc: 'Recorre todos los acordes de la escala menor, cada uno una quinta abajo del anterior.', use: 'Muy usado en jazz-menor y en música barroca. Es un ejercicio excelente.', ex: '' },
    { id: 'prestamo', lv: 3, mode: 'M', n: 'Préstamo modal I – IV – iv – I', t: ['I', 'IV', 'iv', 'I'], bpm: 70, rep: 1,
      desc: 'Se “toma prestado” el iv menor del tono paralelo. Un golpe de color melancólico inesperado.', use: 'Baladas de pop-rock. En Do: DO – FA – fa – DO.', ex: '' },
    { id: 'bvii', lv: 3, mode: 'M', n: 'I – ♭VII – IV – I', t: ['I', 'bVII', 'IV', 'I'], bpm: 100, rep: 1,
      desc: 'El ♭VII viene del modo mixolidio; suena rockero y abierto.', use: 'Rock clásico y country-rock. En Sol: SOL – FA – DO – SOL.', ex: '' },
    { id: 'rag', lv: 3, mode: 'M', n: 'Círculo de dominantes', t: ['III7', 'VI7', 'II7', 'V7', 'I'], bpm: 84, rep: 1,
      desc: 'Cada acorde es la dominante del siguiente: MI7 → LA7 → RE7 → SOL7 → DO.', use: 'Ragtime, jazz tradicional y música de salón; entrena el oído para anticipar resoluciones.', ex: '' },
    /* ----- nivel 4 ----- */
    { id: 'diat', lv: 4, mode: 'M', n: 'Círculo diatónico completo', t: ['I', 'IV', 'vii°', 'iii', 'vi', 'ii', 'V', 'I'], bpm: 70, rep: 1,
      desc: 'Los siete grados, cada uno una cuarta arriba del anterior. Pasa por el disminuido.', use: 'Se usa en el barroco y en el jazz; repasa todos los acordes de la tonalidad.', ex: '' },
    { id: 'm-ii-v-i', lv: 4, mode: 'm', n: 'ii° – V7 – i (menor)', t: ['iiø', 'V7', 'i', 'i'], bpm: 76, rep: 1, bars: 1,
      desc: 'La cadencia menor del jazz: el semidisminuido prepara al V7 que resuelve al i.', use: 'Estándares en tonalidad menor y bossa.', ex: '' },
    { id: 'v7v', lv: 4, mode: 'M', n: 'Dominante de la dominante', t: ['I', 'IV', 'V7/V', 'V7', 'I'], bpm: 76, rep: 1,
      desc: 'Se agrega un acorde dominante que apunta al V: RE7 antes de SOL7 en Do mayor.', use: 'Una cadencia con “impulso”; muy común en baladas y música clásica.', ex: '' },
    { id: 'rhythm', lv: 4, mode: 'M', n: 'Cambios de ritmo (A)', t: ['Imaj7', 'vi7', 'ii7', 'V7', 'iii7', 'VI7', 'ii7', 'V7'], bpm: 96, rep: 1,
      desc: 'Dos vueltas de I–vi–ii–V; la segunda cambia al iii7 y VI7 para variar.', use: 'Estructura de decenas de estándares de jazz.', ex: '' },
    { id: 'tritono', lv: 4, mode: 'M', n: 'Sustitución tritonal', t: ['ii7', 'bII7', 'Imaj7', 'Imaj7'], bpm: 78, rep: 1, bars: 1,
      desc: 'En lugar del V7 se toca el ♭II7, que comparte las dos notas clave y baja cromáticamente al I.', use: 'Un recurso de jazz para que la línea del bajo descienda por semitonos.', ex: '' },
    { id: 'backdoor', lv: 4, mode: 'M', n: 'Puerta trasera', t: ['iv7', 'bVII7', 'Imaj7', 'Imaj7'], bpm: 78, rep: 1, bars: 1,
      desc: 'Una resolución al I que viene “desde atrás”: del iv7 al ♭VII7, sin pasar por el V.', use: 'Color de jazz y soul.', ex: '' },
    { id: 'paso', lv: 4, mode: 'M', n: 'Disminuido de paso', t: ['Imaj7', '#i°7', 'ii7', 'V7'], bpm: 80, rep: 1,
      desc: 'Un acorde disminuido en el medio une el I con el ii con un ascenso cromático.', use: 'Introducciones y turnarounds de jazz y de música de salón.', ex: '' }
  ];

  /* ---------- tu cuaderno (transcrito de tus apuntes) ---------- */
  /* cuaderno: una sola vez en grados; la app lo transpone a cualquier tonalidad (como en tus apuntes de Do y de mi) */
  G.NOTEBOOK = [
    { id: 'esc', kind: 'esc', mode: 'M', n: 'La escala y sus acordes', t: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], bpm: 70,
      note: 'Sobre cada nota se arma un acorde: tres mayores, tres menores y uno disminuido.' },
    { id: 'p1', mode: 'M', n: 'Progresión 1', t: ['I', 'vi', 'IV', 'V'], bpm: 76, note: 'La clásica: tónica, relativa menor, subdominante y dominante.' },
    { id: 'p2', mode: 'M', n: 'Progresión 2', t: ['I', 'V', 'vi', 'iii', 'IV', 'ii', 'V'], bpm: 72, note: 'Recorre casi todos los acordes de la tonalidad y termina en el V, que pide volver al I.' },
    { id: 'p3', mode: 'M', n: 'Progresión 3', t: ['I', 'iii', 'vi', 'iii', 'V', 'I7', 'IV', 'ii', 'V'], bpm: 70, note: 'El I7 es la dominante del IV: por eso empuja hacia el IV.' },
    { id: 'tri', mode: 'M', n: 'El triángulo', t: ['IV', 'V', 'I'], bpm: 72, note: 'Los tres acordes vecinos del círculo de quintas: IV, V y I.' },
    { id: 'esc', kind: 'esc', mode: 'm', n: 'La escala y sus acordes', t: ['i', 'ii°', 'III', 'iv', 'V7', 'VI', 'VII'], bpm: 70,
      note: 'El V es mayor (V7) porque se sube la sensible (menor armónica).' },
    { id: 'p1', mode: 'm', n: 'Progresión 1', t: ['i', 'V7', 'i', 'iv', 'i', 'V7', 'i'], bpm: 76, note: 'La cadencia menor básica.' },
    { id: 'p2', mode: 'm', n: 'Progresión 2', t: ['i', 'V7', 'i', 'iv', 'VII7', 'III', 'V7', 'i'], bpm: 76, note: 'Agrega el VII7 y el III antes de volver al V7.' },
    { id: 'p3', mode: 'm', n: 'Progresión 3', t: ['i', 'V7', 'i', 'iv', 'VII7', 'III', 'VI', 'V7', 'i'], bpm: 74, note: 'Suma el VI en el recorrido descendente.' },
    { id: 'p4', mode: 'm', n: 'Progresión 4', t: ['i', 'V7', 'i', 'iv', 'VII7', 'III', 'VI', 'II', 'V7', 'i'], bpm: 72, note: 'El II mayor es la dominante del V7 (dominante secundaria).' },
    { id: 'j1', mode: 'm', n: 'Juego: III – VII', t: ['III', 'VII', 'III', 'VII'], bpm: 80, note: 'Alternar la relativa mayor y la subtónica sobre la tonalidad menor.' },
    { id: 'j2', mode: 'm', n: 'Juego: III – iv', t: ['III', 'iv', 'III', 'iv'], bpm: 80, note: 'Alternar la relativa mayor con el iv.' },
    { id: 'z', mode: 'm', n: 'La Z', t: ['III', 'v', 'i', 'VII', 'III', 'V7', 'i'], bpm: 74, note: 'Un recorrido en zigzag por la tonalidad menor que termina en V7 – i.' }
  ];

  /* ---------- lecciones ---------- */
  G.LESSONS = [
    { id: 'notas', t: 'Notas, tonos y semitonos', sub: 'El alfabeto de la música y dónde está en el mástil', blocks: [
      { p: 'Hay **12 notas**: Do, Do#, Re, Re#, Mi, Fa, Fa#, Sol, Sol#, La, La#, Si. Después de Si vuelve Do, una octava más arriba.' },
      { p: 'En la guitarra, **un traste es un semitono** (½) y **dos trastes son un tono** (T). Entre Mi–Fa y entre Si–Do solo hay un semitono; entre las demás notas naturales hay un tono completo.' },
      { chromatic: 1 },
      { h: 'Las notas naturales en el mástil' },
      { p: 'Toca cualquier punto del mástil para escuchar la nota. Cada cuerda al aire es Mi – La – Re – Sol – Si – Mi (de la 6ª a la 1ª).' },
      { neckNat: 1 },
      { tip: 'Un sostenido (#) sube medio tono y un bemol (b) lo baja. Do# y Reb son la misma tecla con nombres distintos.' }
    ] },
    { id: 'intervalos', t: 'Intervalos', sub: 'La distancia entre dos notas: el ladrillo de escalas y acordes', blocks: [
      { p: 'Un **intervalo** es la distancia entre dos notas. Tiene dos datos: el **número** (cuántos grados hay: 2ª, 3ª, 4ª…) y la **calidad** (mayor, menor, justa, aumentada, disminuida), que depende de los **semitonos** exactos.' },
      { intervals: 1 },
      { h: 'Cómo se nombran' },
      { p: 'El número se cuenta con las letras: de Do a Mi hay Do–Re–Mi, o sea una **3ª**. La calidad la da la cantidad de semitonos: de Do a Mi son 4 semitonos (3ª **mayor**); de Do a Mib son 3 (3ª **menor**).' },
      { p: 'Las **2ª, 3ª, 6ª y 7ª** pueden ser mayores o menores. Las **4ª, 5ª y 8ª** son **justas** (suenan firmes y estables). El intervalo de 6 semitonos es el **tritono**: el más inestable.' },
      { h: 'Una escala es una fila de intervalos' },
      { p: 'Mira cada nota de la escala como un intervalo medido desde la raíz. Así entiendes por qué la mayor suena alegre (3ª mayor) y la menor suena triste (3ª menor).' },
      { ivscale: 1 },
      { tip: 'En el mástil un intervalo tiene **siempre la misma forma**, en cualquier traste. Aprende la forma de la 3ª, la 5ª y la 7ª y las verás en todas partes. Además: 3ª menor + 3ª mayor = acorde menor; 3ª mayor + 3ª menor = acorde mayor.' },
      { go: ['/mastil/escalas', 'Practicar escalas en terceras, cuartas y quintas'] }
    ] },
    { id: 'mayor', t: 'La escala mayor', sub: 'La base de todo: cómo se forma y qué acordes salen de ella', blocks: [
      { p: 'La escala mayor sigue siempre la misma fórmula, sin importar la nota de partida: **T – T – ½ – T – T – T – ½**.' },
      { scale: 'mayor' },
      { p: 'Cada nota de la escala es un **grado** (I a VII). Si construyes un acorde sobre cada grado usando solo las notas de la escala, obtienes los **acordes de la tonalidad**: tres mayores, tres menores y uno disminuido.' },
      { dia: 'M' },
      { tip: 'En cualquier tonalidad mayor el patrón es: I mayor · ii menor · iii menor · IV mayor · V mayor · vi menor · vii° disminuido.' }
    ] },
    { id: 'menor', t: 'Las escalas menores', sub: 'Natural, armónica y melódica', blocks: [
      { p: 'La **menor natural** es la escala mayor empezando por su sexto grado (Do mayor → la menor). Fórmula: **T – ½ – T – T – ½ – T – T**.' },
      { scale: 'menor' },
      { p: 'La **menor armónica** sube el 7º grado medio tono. Esa nota (la sensible) crea un V mayor (en mi menor: SI o SI7) que resuelve con fuerza al i, igual que en tu cuaderno.' },
      { scale: 'armonica' },
      { p: 'La **menor melódica** (la versión de jazz) sube el 6º y el 7º grado. Sirve para melodías que suben suavemente.' },
      { scale: 'melodica' },
      { cmp: ['menor', 'armonica', 'melodica'] },
      { dia: 'm' },
      { tip: 'Cada tonalidad mayor tiene una relativa menor que usa las mismas notas y los mismos acordes: Do mayor y la menor, Sol mayor y mi menor… (el círculo de quintas las muestra juntas).' }
    ] },
    { id: 'pent', t: 'Pentatónicas y blues', sub: 'Las escalas de solos y de improvisación', blocks: [
      { p: 'La **pentatónica** tiene solo 5 notas: se quitan los grados que chocan. Por eso casi no se puede “equivocar” al improvisar.' },
      { scale: 'pentm' },
      { p: 'La **pentatónica menor** (1 – ♭3 – 4 – 5 – ♭7) funciona sobre acordes menores y sobre el blues.' },
      { scale: 'pentM' },
      { p: 'La **pentatónica mayor** (1 – 2 – 3 – 5 – 6) suena alegre: country, pop y gospel.' },
      { scale: 'blues' },
      { p: 'La **escala de blues** añade la “nota azul” (♭5) a la pentatónica menor. Pasa rápido por ella: da tensión y carácter.' },
      { tip: 'Sobre un acorde de La menor (o un blues en La) usa la pentatónica menor de La: La – Do – Re – Mi – Sol. Ve a Mástil → Escalas para tocarla en el diapasón.' }
    ] },
    { id: 'union', t: 'Unir y combinar escalas', sub: 'Enlazar posiciones por todo el mástil y formar una escala a partir de otra', blocks: [
      { p: 'Cuando se habla de “unir escalas” hay **dos ideas** distintas. Las dos te hacen tocar con más libertad.' },
      { h: '1 · Enlazar las posiciones del mástil' },
      { p: 'Una escala no vive en un solo lugar: se puede tocar en **5 a 7 posiciones** a lo largo del mástil. Cada posición **comparte notas con la vecina**: el final de una es el comienzo de la siguiente. Si las memorizas por separado, solo tienes “cajitas”; si las enlazas, tienes **una sola escala que recorre todo el mástil**.' },
      { p: 'Truco: en cada cuerda toca 2 notas y avanza en diagonal (viajas por el mástil), o 3 notas por cuerda (te quedas en la posición). Alternar entre las dos te permite subir y bajar de posición sin parar.' },
      { go: ['/mastil/escalas', 'Ver las posiciones enlazadas en el mástil'] },
      { h: '2 · Formar una escala a partir de otra' },
      { p: 'Muchas escalas son **la misma base con notas añadidas**. La pentatónica menor es la base: si le sumas una nota la conviertes en blues; si le sumas dos, en menor natural. Así **no aprendes escalas nuevas, solo notas extra**.' },
      { combine: 1 },
      { h: 'Una sola escala para toda la canción' },
      { p: 'Si todos los acordes de una progresión vienen de una misma tonalidad, **una sola escala sirve para toda la progresión**. Sobre DO – la – FA – SOL puedes tocar Do mayor entera (o su pentatónica) sin cambiar de escala en cada acorde.' },
      { tip: 'Cada pentatónica mayor tiene una pentatónica menor “gemela” con las mismas notas: Do mayor pent. = la menor pent. Por eso un solo dibujo en el mástil sirve para las dos; solo cambia cuál nota es tu “casa” (la raíz).' }
    ] },
    { id: 'modos', t: 'Modos, primer vistazo', sub: 'La misma escala mayor con otro punto de partida', blocks: [
      { p: 'Un modo es la escala mayor empezando en otro grado. Cada uno tiene un color:' },
      { modes: 1 },
      { tip: 'Frigio (♭2) es el sonido “español” de la música flamenca. Mixolidio (♭7) es el del rock y los blues mayores.' }
    ] },
    { id: 'grados', t: 'Grados y funciones', sub: 'Para qué sirve cada acorde dentro de una canción', blocks: [
      { p: 'No todos los acordes hacen lo mismo. Se agrupan en tres **funciones**:' },
      { fns: 1 },
      { p: 'Una canción suele salir del reposo (tónica), pasa por subdominante, llega a la tensión de la dominante y vuelve a casa. Esa es la razón de que I – IV – V – I suene “completo”.' },
      { dia: 'M', explain: 1 },
      { tip: 'Piensa en grados en vez de nombres: I – V – vi – IV sirve para cualquier tonalidad. En Do es DO – SOL – la – FA; en Sol es SOL – RE – mi – DO.' }
    ] },
    { id: 'circulo', t: 'Círculo de quintas', sub: 'El mapa que ordena todas las tonalidades', blocks: [
      { p: 'Cada paso a la derecha sube una quinta y añade un sostenido (Do → Sol → Re…); a la izquierda baja una quinta y añade un bemol (Do → Fa → Sib…). Dentro del círculo están las relativas menores.' },
      { circle: 1 },
      { p: 'Los dos vecinos de una tonalidad son sus acordes IV y V. Por eso **tres casillas seguidas forman un triángulo**: por ejemplo Fa – Do – Sol son IV – I – V de Do mayor, y DO – RE – SOL son IV – V – I de Sol mayor (el “triángulo” de tu cuaderno).' },
      { tip: 'Las tonalidades vecinas se parecen mucho (comparten 6 de 7 notas): por eso modular a la vecina suena natural.' }
    ] },
    { id: 'acordes', t: 'Cómo se forman los acordes', sub: 'Apilar terceras: tríadas y séptimas', blocks: [
      { p: 'Un acorde se forma **apilando terceras** sobre una nota raíz. La **tríada** tiene tres notas: raíz, tercera y quinta. La tercera decide si suena mayor o menor.' },
      { build: 1 },
      { p: 'Al apilar una cuarta nota se obtienen las **séptimas**: 7 (dominante), maj7, m7, m7b5 y dim7, cada una con una función propia.' },
      { tip: 'Las notas repetidas en otras cuerdas siguen siendo el mismo acorde. Por eso un acorde se puede tocar de muchas maneras (abierto, con cejilla, en requinto…). Mira Acordes y Mástil → Requinto.' }
    ] }
  ];
  G.MODES = [
    { id: 'dorico', n: 'Dórico', c: 'Menor con 6ª mayor: sonido suave y moderno (muy usado en jazz y rock).' },
    { id: 'frigio', n: 'Frigio', c: 'Menor con 2ª bemol: oscuro, flamenco.' },
    { id: 'lidio', n: 'Lidio', c: 'Mayor con 4ª aumentada: soñador y luminoso.' },
    { id: 'mixolidio', n: 'Mixolidio', c: 'Mayor con 7ª bemol: rockero, abierto.' },
    { id: 'locrio', n: 'Locrio', c: 'El más inestable: tiene la 5ª bemol.' }
  ];
})(self.G = self.G || {});
