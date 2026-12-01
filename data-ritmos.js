/* data-ritmos.js · tabla de ritmos y rasgueos
   Símbolos del patrón: D abajo fuerte · d abajo suave · U arriba · u arriba suave · X golpe apagado (chasquido) ·
   m palm mute (abajo cortito) · p bajo (nota grave del acorde) · f bajo de quinta · i m a = cuerdas 3ª, 2ª y 1ª (arpegio) · - silencio
   fid: 'compas' = el compás está confirmado en fuentes; 'did' = patrón didáctico (guía de estudio, no una norma). */
(function (G) {
  'use strict';
  const L48 = '1 y 2 y 3 y 4 y', L16 = '1 e y a 2 e y a', L28 = '1 y 2 y', L68 = '1 y a 2 y a', L34 = '1 y 2 y 3 y';
  const MAJ = { mode: 'M', t: ['I', 'V', 'vi', 'IV'], key: 0 }, MIN = { mode: 'm', t: ['i', 'iv', 'V7', 'i'], key: 9 };
  G.RITMOS = [
    /* ---------- Pop y rock ---------- */
    { id: 'balada-pop', g: 'Pop y rock', n: 'Balada pop', meter: '4/4', bpm: [60, 92, 76], sb: 0.5, lab: L48, fid: 'did', prog: MAJ,
      d: 'El rasgueo más usado en baladas y canciones de fogata. Se cuenta “1 – y 2 – y 3 – y 4 – y” y la mano nunca deja de moverse: los silencios son golpes en el aire.',
      use: 'Baladas, pop, canción de autor, música cristiana y casi cualquier canción lenta o media.',
      vers: [
        { id: 'base', n: 'Base', pat: 'D - D U - U D U', d: 'La “balada de oro”: abajo, abajo-arriba, arriba, abajo-arriba.' },
        { id: 'suave', n: 'Suave', pat: 'D - d u - u d u', d: 'El mismo patrón pero con dinámica: acentúa el 1 y toca el resto suave. Ideal para estrofas.' },
        { id: 'chasquido', n: 'Con chasquido', pat: 'D - X U - U D U', d: 'Se tapa la cuerda con la palma en el 2º tiempo: marca el pulso como una caja.' },
        { id: 'arpegio', n: 'Arpegiada', pat: 'p i m a m i m i', d: 'En vez de rasguear, se tocan las cuerdas una por una: pulgar (bajo), índice, medio, anular. Para intros y estrofas íntimas.' }
      ] },
    { id: 'rock', g: 'Pop y rock', n: 'Rock', meter: '4/4', bpm: [96, 150, 120], sb: 0.5, lab: L48, fid: 'did', prog: { mode: 'M', t: ['I', 'IV', 'V', 'IV'], key: 7 },
      d: 'Corcheas parejas y mucha energía: el pulso lo marca la mano que no para y los acentos van en 2 y 4.',
      use: 'Rock, pop-rock, rock and roll y punk.',
      vers: [
        { id: 'corcheas', n: 'Corcheas', pat: 'D d D d D d D d', d: 'Todo hacia abajo, acentuando los tiempos fuertes. Es el rock más básico.' },
        { id: 'sincopa', n: 'Con síncopa', pat: 'D D - U D D - U', d: 'Un silencio en el 3er “y” da empuje y vuelve el patrón más interesante.' },
        { id: 'palm', n: 'Palm mute', pat: 'D M D M D M D M', d: 'Se apoya el canto de la mano derecha sobre las cuerdas junto al puente: golpes cortitos y secos para riffs con potencia.' }
      ] },
    { id: 'balada-clasica', g: 'Pop y rock', n: 'Balada clásica (6/8)', meter: '6/8', bpm: [50, 82, 66], sb: 0.5, lab: L68, fid: 'did', prog: { mode: 'M', t: ['I', 'vi', 'IV', 'V'], key: 0 },
      d: 'La balada romántica de siempre: dos pulsos largos divididos en tres (1-y-a, 2-y-a). El arpegio balancea como una mecedora.',
      use: 'Baladas románticas, canciones de los 70 y 80, música cristiana lenta.',
      vers: [
        { id: 'arpegio', n: 'Arpegio 6/8', pat: 'p i m a m i', d: 'El clásico: bajo, tres notas hacia arriba y regreso. Cada nota dura una corchea.' },
        { id: 'rasgueo', n: 'Rasgueado', pat: 'D - U D U -', d: 'Para cuando la canción sube de intensidad: el mismo balanceo, con la mano de punta a punta.' },
        { id: 'bajo-acorde', n: 'Bajo y acorde', pat: 'p - D f - D', d: 'Bajo en el 1 y en el 4, acorde en 3 y 6: más estructurado, ideal para guitarra sola.' }
      ] },
    { id: 'cumbia', g: 'Pop y rock', n: 'Cumbia', meter: '4/4', bpm: [80, 112, 92], sb: 0.5, lab: L48, fid: 'did', prog: { mode: 'm', t: ['i', 'iv', 'V7', 'i'], key: 9 },
      d: 'La cumbia se toca a contratiempo: el tiempo fuerte casi no se rasguea (se deja en silencio o con un golpe apagado) y el acorde cae entre los tiempos.',
      use: 'Cumbia colombiana, cumbia andina y cumbia popular.',
      vers: [
        { id: 'contra', n: 'Contratiempo', pat: '- D - D - D - D', d: 'Silencio en cada tiempo y rasgueo en el “y”: es el patrón base descrito en cursos de guitarra.' },
        { id: 'dos', n: 'Contratiempo de dos toques', pat: 'X - D U X - D U', d: 'Golpe apagado, silencio, dedos abajo y pulgar arriba; luego se repite.' },
        { id: 'bajos', n: 'Bajos y contratiempo', pat: 'p - D - f - D -', d: 'Bajo de la tónica, contratiempo del acorde, bajo de la quinta y contratiempo. Es la versión más completa.' }
      ] },
    /* ---------- Ecuador ---------- */
    { id: 'sanjuanito', g: 'Ecuador', n: 'Sanjuanito', meter: '2/4', bpm: [96, 132, 112], sb: 0.25, lab: L16, fid: 'compas', prog: MIN,
      d: 'Ritmo binario (2/4), alegre y bailable, casi siempre en tonalidad menor. Las frases son cuadradas: se repiten cada 2, 4 u 8 compases. Tradicionalmente el tambor toca dos golpes por pulso.',
      use: 'Música indígena y mestiza de la sierra ecuatoriana; también en versiones modernas.',
      vers: [
        { id: 'base', n: 'Tradicional', pat: 'D U U D - X - -', d: 'Abajo, arriba, arriba, abajo, vacío (la mano pasa sin tocar) y chasquido. Así se toca el sanjuanito de guitarra.' },
        { id: 'corchea', n: 'Base didáctica', pat: 'D U D - D U D -', d: 'Dos semicorcheas y una corchea en cada pulso; versión de estudio.' },
        { id: 'saltashpa', n: 'Saltashpa (rápido)', pat: 'D U D U', sb: 0.5, lab: L28, bpm: [110, 150, 128], d: 'Cuando el sanjuanito es muy vivo y saltarín se llama saltashpa: se rasguea continuo, abajo-arriba.' }
      ] },
    { id: 'pasillo', g: 'Ecuador', n: 'Pasillo', meter: '3/4', bpm: [76, 120, 96], sb: 0.5, lab: L34, fid: 'compas', prog: { mode: 'm', t: ['i', 'iv', 'V7', 'i'], key: 4 },
      d: 'Ritmo ternario (3/4) derivado del vals europeo. Lento y melancólico, casi siempre en menor. Se divide en secciones A–B–A. El acompañamiento clásico alterna bajos y rasgueos.',
      use: 'El pasillo ecuatoriano “de salón”, serenatas y música romántica nacional.',
      vers: [
        { id: 'base', n: 'Bajo bajo acorde', pat: 'p - p - D -', d: 'Tres negras: dos veces el bajo principal y luego el acorde. Patrón básico de los métodos de pasillo.' },
        { id: 'quinta', n: 'Con bajo secundario', pat: 'f - f - D -', d: 'Igual que el básico pero con el bajo secundario (la quinta del acorde); se usa al repetir un acorde en el 2º compás.' },
        { id: 'fiestero', n: 'Fiestero', pat: 'p - f - D -', d: 'Se alternan los bajos principal y secundario en el mismo compás.' },
        { id: 'apagado', n: 'Apagado', pat: 'p - X - D -', d: 'Un silencio relleno con un golpe apagado de percusión.' },
        { id: 'rasgueado', n: 'Rasgueado', pat: 'D U D - D -', d: 'Sin bajos: se rasguea todo y el primer tiempo se divide en dos corcheas.' }
      ] },
    { id: 'albazo', g: 'Ecuador', n: 'Albazo', meter: '6/8', bpm: [92, 132, 108], sb: 0.5, lab: L68, fid: 'compas', prog: MIN,
      d: 'Compás compuesto (6/8), festivo y caprichoso, casi siempre en menor. Su rasgo es una síncopa: la última corchea del segundo pulso se une con el primer tiempo del compás siguiente. Se describe como un yaraví tocado en un tiempo más ágil.',
      use: 'Fiestas de la sierra, serenatas al amanecer (“alba”) y música popular ecuatoriana.',
      vers: [
        { id: 'base', n: 'Tradicional', pat: 'D U D X U -', d: 'Abajo, arriba, abajo, abajo con chasquido (golpe apagado) y arriba.' },
        { id: 'sincopa', n: 'Con síncopa', pat: '- D D U D U', d: 'El 1er tiempo queda en silencio porque la última nota del compás anterior lo sostiene (síncopa).' },
        { id: 'sencillo', n: 'Sencillo', pat: 'D - U D U -', d: 'Versión simplificada, ideal para aprender el movimiento del 6/8.' },
        { id: 'arpegio', n: 'Arpegiado', pat: 'p i m p m i', d: 'Para introducciones y versiones cantadas más tranquilas.' }
      ] },
    { id: 'tonada', g: 'Ecuador', n: 'Tonada', meter: '6/8', bpm: [72, 108, 90], sb: 0.5, lab: L68, fid: 'compas', prog: { mode: 'm', t: ['i', 'VII', 'VI', 'V7'], key: 9 },
      d: 'También en 6/8, alegre y más ágil que el danzante. Se acompaña con rasgueos suaves que dejan oír el texto de la canción.',
      use: 'Canciones de autor ecuatorianas y repertorio andino cantado.',
      vers: [
        { id: 'base', n: 'Base', pat: 'D - U D - U', d: 'Dos grupos de tres corcheas con acento en el 1 y el 4.' },
        { id: 'arpegio', n: 'Arpegiada', pat: 'p i m p m i', d: 'Cuando la voz es la protagonista.' }
      ] },
    { id: 'yaravi', g: 'Ecuador', n: 'Yaraví', meter: '6/8', bpm: [44, 70, 56], sb: 0.5, lab: L68, fid: 'compas', prog: { mode: 'm', t: ['i', 'iv', 'V7', 'i'], key: 4 },
      d: 'Lento, triste y melancólico (6/8). Es el antepasado del albazo: su parte final suele acelerarse hasta convertirse en albazo.',
      use: 'Canto lírico andino y serenatas de amor y tristeza.',
      vers: [
        { id: 'arpegio', n: 'Arpegio lento', pat: 'p i m a m i', d: 'Cada nota se deja sonar completa: tiempo para respirar.' },
        { id: 'rasgueo', n: 'Rasgueo lento', pat: 'D - - D U -', d: 'Dos golpes por compás y mucho espacio.' }
      ] },
    { id: 'danzante', g: 'Ecuador', n: 'Danzante', meter: '6/8', bpm: [60, 90, 74], sb: 0.5, lab: L68, fid: 'compas', prog: { mode: 'm', t: ['i', 'VII', 'i', 'V7'], key: 9 },
      d: 'Ritmo moderado de carácter ritual (6/8), sobre escalas pentatónicas menores, con motivos que se repiten como una procesión.',
      use: 'Fiestas tradicionales, música instrumental andina y arreglos de guitarra.',
      vers: [
        { id: 'base', n: 'Base', pat: 'p - D f - D', d: 'Un bajo, un acorde corto: marcha lenta y firme.' }
      ] },
    { id: 'pasacalle', g: 'Ecuador', n: 'Pasacalle', meter: '2/4', bpm: [96, 136, 116], sb: 0.5, lab: L28, fid: 'compas', prog: { mode: 'M', t: ['I', 'V7', 'V7', 'I'], key: 0 },
      d: 'Alegre y marchante (2/4); comparte ritmo y estructura con el pasodoble español: bajo y acorde en alternancia.',
      use: 'Fiestas populares, desfiles y música de banda.',
      vers: [
        { id: 'base', n: 'Bajo-acorde', pat: 'p D f D', d: 'El “um-pa” de marcha: bajo de raíz, acorde, bajo de quinta, acorde.' },
        { id: 'rasgueado', n: 'Rasgueado', pat: 'D U D U', d: 'Para acompañar con voz y percusión.' }
      ] },
    /* ---------- Bolivia ---------- */
    { id: 'huayno', g: 'Bolivia', n: 'Huayño', meter: '2/4', bpm: [96, 132, 112], sb: 0.25, lab: L16, fid: 'did', prog: MIN,
      d: 'El baile más difundido del altiplano andino. Su célula típica es una corchea seguida de dos semicorcheas y luego dos corcheas (♪ ♬ ♪ ♪), en tonalidad menor o mayor.',
      use: 'Música del altiplano: Bolivia y Perú; se toca con charango y guitarra.',
      vers: [
        { id: 'base', n: 'Célula típica', pat: 'D - D U D - D -', d: 'Corchea – dos semicorcheas – dos corcheas: la figura base del huayño.' },
        { id: 'lleno', n: 'Lleno', pat: 'D - D U D - D U', d: 'Se llena el último tiempo para dar más empuje.' },
        { id: 'chasquido', n: 'Con chasquido', pat: 'D - X U D - X -', d: 'Un chasquido imita la caja o el bombo en el segundo golpe de cada pulso.' }
      ] },
    { id: 'cueca', g: 'Bolivia', n: 'Cueca', meter: '6/8', bpm: [100, 140, 120], sb: 0.5, lab: L68, fid: 'did', prog: MAJ,
      d: 'Compás de 6/8 que se mezcla con 3/4 (hemiola): las mismas seis corcheas se agrupan en 3+3 o en 2+2+2. Es la gracia de la cueca.',
      use: 'Cueca boliviana, chilena y argentina; se baila con pañuelo.',
      vers: [
        { id: '68', n: 'Sentido 6/8', pat: 'D - U D - U', d: 'Acentos en el 1 y el 4: dos pulsos largos de tres.' },
        { id: '34', n: 'Sentido 3/4', pat: 'D - D - D -', d: 'Acentos cada dos corcheas: tres pulsos de dos. Alternarlos es el truco de la cueca.' },
        { id: 'mixta', n: 'Mezclada', pat: 'D - D D - D', d: 'Mezcla los dos sentidos dentro del mismo compás.' }
      ] },
    { id: 'morenada', g: 'Bolivia', n: 'Morenada', meter: '2/4', bpm: [76, 104, 90], sb: 0.5, lab: L28, fid: 'did', prog: MIN,
      d: 'Marcha lenta y pesada, con carácter solemne. El bajo y el acorde marcan un paso firme; los chasquidos recuerdan al bombo y a las matracas.',
      use: 'Fiestas del altiplano (Carnaval de Oruro) y arreglos instrumentales.',
      vers: [
        { id: 'base', n: 'Paso firme', pat: 'D X D U', d: 'Acorde, chasquido, acorde, arriba: pesado y marcado.' }
      ] },
    { id: 'saya', g: 'Bolivia', n: 'Saya', meter: '2/4', bpm: [96, 128, 108], sb: 0.25, lab: L16, fid: 'did', prog: MIN,
      d: 'Ritmo de origen afroboliviano, muy sincopado: los acentos caen fuera del tiempo y dan balanceo.',
      use: 'Afroboliviano de los Yungas y bandas modernas.',
      vers: [
        { id: 'base', n: 'Sincopada', pat: 'D - X U - U D -', d: 'Acento en el 1, chasquido y arriba antes del 2º pulso: el balanceo de la saya.' }
      ] }
  ];
})(self.G = self.G || {});
