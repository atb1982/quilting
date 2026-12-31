// All interface and page text, in English and Spanish.
// Each entry is a pair: [English, Spanish].

export const UI = {
  site: ['Quilting for Community Recovery', 'Quilting for Community Recovery'],
  skip: ['Skip to content', 'Saltar al contenido'],
  menu: ['Menu', 'Menú'],
  squares: ['Squares', 'Cuadros'],
  quilts: ['Quilts', 'Quilts'],
  workshops: ['Workshops', 'Talleres'],
  patterns: ['Research', 'Investigación'],
  project: ['About', 'Acerca de'],
  team: ['Team', 'Equipo'],
  gallery: ['Virtual gallery', 'Galería virtual'],
  all: ['All', 'Todos'],
  community: ['Workshop', 'Taller'],
  motif: ['Motif', 'Motivo'],
  object: ['Fabric square', 'Cuadro de tela'],
  detail: ['Detail of', 'Detalle de'],
  installed: ['Part of', 'Parte de'],
  number: ['Number', 'Número'],
  made: ['Made at', 'Realizado en'],
  withWords: ['With the maker’s words', 'Con palabras de quien lo hizo'],
  grid: ['Grid', 'Cuadrícula'],
  list: ['List', 'Lista'],
  play: ['Slideshow', 'Presentación'],
  prev: ['Previous square', 'Cuadro anterior'],
  next: ['Next square', 'Cuadro siguiente'],
  close: ['Close', 'Cerrar'],
  auto: ['Play', 'Reproducir'],
  pause: ['Pause', 'Pausar'],
  zoom: ['Enlarge', 'Ampliar'],
  open: ['Open this square', 'Abrir este cuadro'],
  untitled: ['Untitled', 'Sin título'],
  words: ['Maker’s statement', 'Texto de quien lo hizo'],
  transFrom: ['Working translation. The maker wrote in Spanish.', 'Traducción de trabajo. El texto original está en inglés.'],
  trans: ['Working translation', 'Traducción de trabajo'],
  what: ['Description', 'Descripción'],
  sketch: ['Preparatory sketch', 'Boceto preparatorio'],
  sketchNote: ['Drawn on the inspiration sheet before any fabric was cut.', 'Dibujado en la hoja de inspiración antes de cortar la tela.'],
  finished: ['The square', 'El cuadro'],
  place: ['Place in the quilt', 'Lugar en el quilt'],
  notInQuilt: ['This square was too heavy to be sewn into a quilt.', 'Este cuadro era demasiado pesado para coserlo a un quilt.'],
  alsoWith: ['Motifs', 'Motivos'],
  back: ['All squares', 'Todos los cuadros'],
  count: ['squares', 'cuadros'],
  count1: ['square', 'cuadro'],
  of: ['of', 'de'],
  none: ['No square matches these filters.', 'Ningún cuadro coincide con estos filtros.'],
  reset: ['Clear filters', 'Quitar filtros'],
  participants: ['participants', 'participantes'],
  partner: ['Partner', 'Organización aliada'],
  notFound: ['That page does not exist.', 'Esa página no existe.'],
  home: ['Go to the home page', 'Ir a la página de inicio'],
  rights: ['Photographs and text © 2026 Quilting for Community Recovery. Each square belongs to its maker and community.', 'Fotografías y textos © 2026 Quilting for Community Recovery. Cada cuadro pertenece a quien lo hizo y a su comunidad.'],
  contact: ['Contact', 'Contacto']
};

export const MOTIFS = {
  rain: ['Rain and storm', 'Lluvia y tormenta'],
  water: ['River and water', 'Río y agua'],
  heart: ['Heart', 'Corazón'],
  mountains: ['Mountains', 'Montañas'],
  trees: ['Trees and leaves', 'Árboles y hojas'],
  house: ['House', 'Casa'],
  sun: ['Sun', 'Sol'],
  people: ['People', 'Personas'],
  aid: ['Help and supplies', 'Ayuda y provisiones'],
  animals: ['Animals', 'Animales'],
  words: ['Words on fabric', 'Palabras en la tela']
};

export const WORKSHOPS = [
  { id: 'w1', place: 'asheville', n: 15, people: 16,
    name: ['Asheville, October 2025', 'Asheville, octubre de 2025'], date: ['October 2, 2025', '2 de octubre de 2025'],
    partner: 'Colaborativa La Milpa',
    text: ['The first workshop, held a year after the storm with members of Asheville’s Hispanic community. La Milpa asked for a welcoming setting without time pressure, so we made the Asheville sessions longer.',
      'El primer taller, un año después de la tormenta, con miembros de la comunidad hispana de Asheville. La Milpa pidió un ambiente acogedor y sin presión de tiempo, así que alargamos las sesiones de Asheville.'] },
  { id: 'w3', place: 'boone', n: 9, people: 9,
    name: ['Boone, October 2025', 'Boone, octubre de 2025'], date: ['October 4, 2025', '4 de octubre de 2025'],
    partner: ['Watauga County Public Library', 'Biblioteca Pública del Condado de Watauga'],
    text: ['Nine residents gathered at the public library. Hearts and layered mountain ridges run through the squares they made.',
      'Nueve residentes se reunieron en la biblioteca pública. Los corazones y las capas de montañas recorren los cuadros que hicieron.'] },
  { id: 'w2', place: 'marshall', n: 0, people: 6,
    name: ['Marshall, October 2025', 'Marshall, octubre de 2025'], date: ['October 2025', 'Octubre de 2025'],
    partner: 'Partnership for Appalachian Girls’ Education (PAGE)',
    text: ['PAGE shaped the session around its knowledge of the girls taking part. They kept their squares for a quilting project of their own, so those squares are not shown here.',
      'PAGE adaptó la sesión a partir de lo que sabe de las niñas que participaron. Ellas conservaron sus cuadros para un proyecto propio de quilting, por lo que no se muestran aquí.'] },
  { id: 'w4', place: 'morganton', n: 10, people: 0,
    name: ['Morganton, March 16, 2026', 'Morganton, 16 de marzo de 2026'], date: ['March 16, 2026', '16 de marzo de 2026'],
    partner: 'The Industrial Commons (TOSS Studio)',
    text: ['Elementary and secondary students worked in the TOSS Studio. The Industrial Commons guided the choice of materials for young makers.',
      'Estudiantes de primaria y secundaria trabajaron en el TOSS Studio. The Industrial Commons orientó la selección de materiales para autores jóvenes.'] },
  { id: 'w5', place: 'morganton', n: 17, people: 0,
    name: ['Morganton, March 17, 2026', 'Morganton, 17 de marzo de 2026'], date: ['March 17, 2026', '17 de marzo de 2026'],
    partner: 'The Industrial Commons (TOSS Studio)',
    text: ['A second group of students met the next day. Together, the two Morganton sessions brought 32 participants, and a house appears in 14 of their 27 squares.',
      'Un segundo grupo de estudiantes se reunió al día siguiente. Las dos sesiones de Morganton sumaron 32 participantes, y en 14 de sus 27 cuadros aparece una casa.'] },
  { id: 'w6', place: 'asheville', n: 16, people: 16,
    name: ['Asheville, March 2026', 'Asheville, marzo de 2026'], date: ['March 18, 2026', '18 de marzo de 2026'],
    partner: 'Colaborativa La Milpa',
    text: ['We returned to La Milpa with a different group, about eighteen months after the storm, when roads and services were working again. Repair trucks and excavators appear on the fabric, and there are more suns.',
      'Volvimos a La Milpa con otro grupo, unos dieciocho meses después de la tormenta, cuando las carreteras y los servicios ya funcionaban. En la tela aparecen camiones de reparación y excavadoras, y hay más soles.'] }
];

export const PLACES = {
  asheville: { name: 'Asheville', ws: ['w1', 'w6'], line: ['Two workshops, 32 participants', 'Dos talleres, 32 participantes'], partner: 'Colaborativa La Milpa' },
  boone: { name: 'Boone', ws: ['w3'], line: ['One workshop, 9 participants', 'Un taller, 9 participantes'], partner: ['Watauga County Public Library', 'Biblioteca Pública del Condado de Watauga'] },
  marshall: { name: 'Marshall', ws: ['w2'], line: ['One workshop, 6 participants', 'Un taller, 6 participantes'], partner: 'PAGE' },
  morganton: { name: 'Morganton', ws: ['w4', 'w5'], line: ['Two workshops, 32 participants', 'Dos talleres, 32 participantes'], partner: 'The Industrial Commons' }
};

// Working layouts. Border colors run top, right, bottom, left.
export const QUILTS = [
  { id: 1, name: ['Asheville, October 2025', 'Asheville, octubre de 2025'], cols: 5, border: ['#C8C640', '#DC3E7B', '#008F50', '#C55F22'],
    cells: [23, 9, 8, 21, 17, 15, 13, 4, 10, 16, 12, 6, 5, 3, 20],
    text: ['Fifteen squares from the first La Milpa workshop, one year after the storm.', 'Quince cuadros del primer taller en La Milpa, un año después de la tormenta.'] },
  { id: 2, name: ['Boone, October 2025', 'Boone, octubre de 2025'], cols: 3, border: ['#BD579F', '#007FD9', '#638E2E', '#D55036'],
    cells: [2, 14, 11, 22, 67, 1, 18, 19, 7],
    text: ['Nine squares from the Watauga County Public Library, the smallest of the five quilts.', 'Nueve cuadros de la Biblioteca Pública del Condado de Watauga, el más pequeño de los cinco quilts.'] },
  { id: 3, name: ['Asheville, March 2026', 'Asheville, marzo de 2026'], cols: 4, border: ['#CA933C', '#C75B42', '#6C9534', '#1B7ED8'],
    cells: [36, 38, 37, 30, 28, 35, 25, 27, 26, 34, 32, 33, 39, 24, 29, 31],
    text: ['Sixteen squares from the return to La Milpa, with rivers, repair trucks and six suns.', 'Dieciséis cuadros del regreso a La Milpa, con ríos, camiones de reparación y seis soles.'] },
  { id: 4, name: ['Morganton, first quilt', 'Morganton, primer quilt'], cols: 4, border: ['#C75290', '#0090E1', '#7F9832', '#D74D3C'],
    cells: [40, 44, 62, 60, 49, 41, 42, 56, 58, 47, 45, 50, 54, 48, 51, 57],
    text: ['Sixteen squares by students who worked at the TOSS Studio in March 2026.', 'Dieciséis cuadros de estudiantes que trabajaron en el TOSS Studio en marzo de 2026.'] },
  { id: 5, name: ['Morganton, second quilt', 'Morganton, segundo quilt'], cols: 5, border: ['#D08C1B', '#7F6FCB', '#90B536', '#D45135'],
    cells: [53, 46, 52, 55, 63, 59, 61, 65, 64, 43],
    text: ['Ten more squares from the two Morganton sessions, set in two rows.', 'Diez cuadros más de las dos sesiones de Morganton, dispuestos en dos filas.'] }
];

export const HOME = {
  sub: ['Fabric squares made in western North Carolina after Hurricane Helene', 'Cuadros de tela hechos en el oeste de Carolina del Norte después del huracán Helene'],
  dates: ['Workshops October 2025 to March 2026', 'Talleres de octubre de 2025 a marzo de 2026'],
  where: ['Asheville, Boone, Marshall and Morganton', 'Asheville, Boone, Marshall y Morganton'],
  hero: 47,
  aboutH: ['Introduction', 'Introducción'],
  intro: ['In September 2024, Hurricane Helene flooded towns, closed roads and left Asheville without drinking water for 53 days. Beginning a year later, 79 people in four communities took part in six quilting workshops and told their experience of the storm in cloth.',
    'En septiembre de 2024, el huracán Helene inundó pueblos, cortó carreteras y dejó a Asheville sin agua potable durante 53 días. A partir de un año después, 79 personas de cuatro comunidades participaron en seis talleres de quilting y contaron en tela su experiencia de la tormenta.'],
  intro2: ['This site presents 67 of the squares they made, with the makers’ own statements where they wrote them. Sixty-six are being joined into five collective quilts, which will be exhibited and then returned to the partner organizations.',
    'Este sitio presenta 67 de los cuadros que hicieron, con los textos de sus autores cuando los escribieron. Sesenta y seis se están uniendo en cinco quilts colectivos, que se exhibirán y luego volverán a las organizaciones aliadas.'],
  more: ['About the project', 'Acerca del proyecto'],
  worksH: ['Selected squares', 'Cuadros seleccionados'],
  works: [2, 38, 59, 21, 34, 43],
  cta: ['View all 67 squares', 'Ver los 67 cuadros'],
  statement: 26,
  quiltsH: ['Collective quilts', 'Quilts colectivos'],
  quiltsCta: ['View the quilts', 'Ver los quilts'],
  galleryCta: ['Enter the virtual gallery', 'Entrar a la galería virtual'],
  patternsH: ['Research', 'Investigación'],
  patternsP: ['Read together, the squares work as textile maps. Four patterns recur across them.', 'Leídos en conjunto, los cuadros funcionan como mapas textiles. Hay cuatro patrones recurrentes.'],
  patternsCta: ['Read the findings', 'Leer los hallazgos']
};

export const SQUARES_PAGE = {
  h: ['Squares', 'Cuadros'],
  p: ['Sixty-seven fabric squares from workshops in Asheville, Boone and Morganton, 2025 and 2026.',
    'Sesenta y siete cuadros de tela de los talleres en Asheville, Boone y Morganton, 2025 y 2026.']
};

export const QUILTS_PAGE = {
  h: ['Quilts', 'Quilts'],
  p: ['Sixty-six squares will be joined into five collective quilts, each set in gray sashing with a border of four colors.',
    'Sesenta y seis cuadros se unirán en cinco quilts colectivos, cada uno montado sobre franjas grises y con un borde de cuatro colores.'],
  note: ['These are working layouts. The order of the squares may change before the quilts are sewn.', 'Estas son composiciones de trabajo. El orden de los cuadros puede cambiar antes de coser los quilts.'],
  tap: ['Select a square to open its page.', 'Selecciona un cuadro para abrir su página.']
};

export const WORKSHOPS_PAGE = {
  h: ['Workshops', 'Talleres'],
  p: ['Six workshops in four mountain communities, each planned with an organization people already knew and trusted. They were free, bilingual, and open to people with no sewing experience.',
    'Seis talleres en cuatro comunidades de montaña, cada uno planeado con una organización que la gente ya conocía y en la que confiaba. Fueron gratuitos, bilingües y abiertos a personas sin experiencia en costura.'],
  mapH: ['Locations', 'Lugares'],
  mapAlt: ['Map of western North Carolina showing Marshall, Asheville, Boone and Morganton', 'Mapa del oeste de Carolina del Norte con Marshall, Asheville, Boone y Morganton'],
  momentsH: ['Format', 'Formato'],
  moments: [
    { img: 'introduce', h: ['Introduce and inspire', 'Introducir e inspirar'], alt: ['Participants write on inspiration sheets around a table with markers and pencils.', 'Participantes escriben en hojas de inspiración alrededor de una mesa con marcadores y lápices.'],
      p: ['We show quilts made as collective memory. Each person chooses the memory of the hurricane they want to share, sketches it on an inspiration sheet and gives it a title.',
        'Mostramos quilts creados como memoria colectiva. Cada persona elige el recuerdo del huracán que quiere compartir, lo boceta en una hoja de inspiración y le da un título.'] },
    { img: 'make', h: ['Make and connect', 'Hacer y conectar'], alt: ['Hands pin and cut green and blue fabric on two squares in progress.', 'Manos que sujetan y cortan tela verde y azul sobre dos cuadros en proceso.'],
      p: ['Participants sew, embroider, glue or draw. Choosing colors, handling textures and exchanging techniques opens conversation.',
        'Los participantes cosen, bordan, pegan o dibujan. Elegir colores, tocar texturas e intercambiar técnicas abre la conversación.'] },
    { img: 'share', h: ['Share and converse', 'Compartir y conversar'], alt: ['A participant holds up a finished square with a crossed-out tap, a candle and a box of food.', 'Una persona sostiene un cuadro terminado con un grifo tachado, una vela y una caja de comida.'],
      p: ['In a closing circle, whoever wants to can show their square and tell as much or as little of its story as they choose. The group listens and does not judge the work.',
        'En un círculo de cierre, quien lo desea muestra su cuadro y cuenta tanto o tan poco de su historia como quiera. El grupo escucha sin evaluar el trabajo.'] }
  ],
  sessionsH: ['Sessions', 'Sesiones'],
  see: ['See these squares', 'Ver estos cuadros']
};

export const PATTERNS = {
  h: ['Research', 'Investigación'],
  p: ['Read together, the squares work like textile maps that tie stories of the storm to particular places. We photographed them, cataloged them, and coded their motifs, materials and texts. Four patterns recur.',
    'Leídos en conjunto, los cuadros funcionan como mapas textiles que vinculan las historias de la tormenta con lugares concretos. Los fotografiamos, los catalogamos y codificamos sus motivos, materiales y textos. Hay cuatro patrones recurrentes.'],
  items: [
    { id: 'water', ex: [47, 15, 43], h: ['Water as excess and scarcity', 'El agua como exceso y carencia'],
      p: ['Floods reach the houses. Taps run dry. Aid workers hand out water from trucks. Water was the center of the disaster twice over: first for its force, then for its absence, which lasted weeks.',
        'Las inundaciones alcanzan las casas. Los grifos se quedan sin agua. Personal humanitario la reparte desde camiones. El agua fue el centro del desastre dos veces: primero por su fuerza y después por su ausencia, que duró semanas.'] },
    { id: 'heart', ex: [2, 7, 4], h: ['Body and territory', 'Cuerpo y territorio'],
      p: ['Hearts appear whole, split, held, stitched and set into mountains. They suggest that losing a landscape is felt as a personal wound, tied to the damage in the place itself.',
        'Los corazones aparecen enteros, partidos, sostenidos, cosidos e integrados a las montañas. Sugieren que la pérdida del entorno se vive como una herida personal, vinculada al daño en el territorio.'] },
    { id: 'aid', ex: [21, 29, 67], h: ['Mutual aid', 'Ayuda mutua'],
      p: ['Joined hands, human chains and deliveries of water and food appear in squares from four workshops. The makers picture themselves and their neighbors as the people who carried the recovery.',
        'Manos unidas, cadenas humanas y repartos de agua y comida aparecen en cuadros de cuatro talleres. Los autores se representan a sí mismos y a sus vecinos como quienes sostuvieron la recuperación.'] },
    { id: 'place', ex: [19, 38, 51], h: ['Distinct local landscapes', 'Entornos locales distintos'],
      p: ['Mountains appear in almost half of the squares from Asheville and Boone, and in only one of the 27 from Morganton. There, the house appears in 14, as a place of both damage and shelter.',
        'Las montañas aparecen en casi la mitad de los cuadros de Asheville y Boone, y solo en uno de los 27 de Morganton. Allí, la casa aparece en 14, como espacio de daño y de refugio.'] }
  ],
  findH: ['Motif index', 'Índice de motivos'],
  findP: ['Select a motif to see where it appears in each group of squares.', 'Selecciona un motivo para ver dónde aparece en cada grupo de cuadros.'],
  findNote: ['Motif labels were assigned from the photographs for this site. They are a reading aid, and the makers may see their squares differently.', 'Las etiquetas de motivos se asignaron para este sitio a partir de las fotografías. Son una ayuda de lectura, y los autores pueden ver sus cuadros de otra manera.'],
  timeH: ['Time and narrative at La Milpa', 'Tiempo y relato en La Milpa'],
  timeP: ['At La Milpa, rain and fallen trees appeared in four of 15 squares in October 2025, and in one of 16 in March 2026, when roads and services had returned. Suns rose from three to six. These were two different groups, so the comparison is only a hint. It suggests that the stories people tell change with time, and that when to hold a workshop is a design decision.',
    'En La Milpa, la lluvia y los árboles caídos aparecieron en cuatro de 15 cuadros en octubre de 2025, y en uno de 16 en marzo de 2026, cuando ya se habían restablecido las carreteras y los servicios. Los soles pasaron de tres a seis. Eran dos grupos distintos, así que la comparación es solo un indicio. Sugiere que lo que se cuenta cambia con el tiempo, y que decidir cuándo hacer un taller es una decisión de diseño.'],
  lessonsH: ['Lessons for the method', 'Lecciones metodológicas'],
  lessons: [
    [['Working by hand made it easier to talk', 'El trabajo manual facilitó la conversación'], ['Choosing colors, touching textures and cutting fabric led participants to share experiences that are hard to put into words.', 'Elegir colores, tocar texturas y cortar telas llevó a los participantes a compartir experiencias difíciles de poner en palabras.']],
    [['The closing circle connected separate stories', 'El círculo de cierre conectó experiencias individuales'], ['Listening to others helped people voice what they had lived through and recognize what they had in common.', 'Escuchar a los demás ayudó a las personas a expresar sus propias vivencias y a reconocer puntos en común.']],
    [['Fabric widened participation and shaped the image', 'La tela amplió la participación e influyó en lo representado'], ['Cloth is familiar, which eased the pressure to make something “right.” Materials also guided the pictures: fabric autumn leaves appear only in October, and repair vehicles only in a March workshop.', 'La tela es cotidiana, y eso redujo la presión de producir algo «correcto». Los materiales también orientaron las imágenes: las hojas de otoño de tela aparecen solo en octubre y la maquinaria de reparación, solo en un taller de marzo.']],
    [['Timing changed the story', 'El momento influyó en lo narrado'], ['What people chose to show a year after the storm differed from what they showed at eighteen months.', 'Lo que la gente eligió mostrar un año después de la tormenta fue distinto de lo que mostró a los dieciocho meses.']]
  ]
};

export const PROJECT = {
  h: ['About', 'Acerca de'],
  q: ['How can quilting, as a collaborative and trauma-informed practice, support emotional recovery and social reconnection in communities affected by Hurricane Helene?',
    '¿Cómo puede el quilting, como práctica colaborativa e informada por el trauma, apoyar la recuperación emocional y la reconexión social en comunidades afectadas por el huracán Helene?'],
  essayH: ['Project', 'Proyecto'],
  body: [
    ['Quilting for Community Recovery is a research-creation project by designers and scholars at three universities in the United States and Colombia. Residents of western North Carolina share their experiences of the hurricane through fabric squares made in workshops with local organizations.',
      'Quilting for Community Recovery es un proyecto de investigación-creación de diseñadores e investigadores de tres universidades de Estados Unidos y Colombia. Residentes del oeste de Carolina del Norte comparten sus experiencias del huracán a través de cuadros de tela creados en talleres con organizaciones locales.'],
    ['The project brings together two ways of working with cloth and memory. In Colombia, textile mapping has let people explore their ties to the places they inhabit and express memory, resistance and hope. In the Appalachians, the quilt passes between generations, keeps family memories and sustains networks of learning among women.',
      'El proyecto reúne dos maneras de trabajar con la tela y la memoria. En Colombia, las cartografías textiles han permitido explorar los vínculos con los lugares que se habitan y expresar memorias, resistencia y esperanza. En los Apalaches, el quilt se transmite entre generaciones, conserva memorias familiares y sostiene redes de aprendizaje entre mujeres.'],
    ['We propose the quilting workshop as an epistemic device: a designed situation in which making with textiles, images and conversation produce knowledge about living through a disaster. It complements interviews and surveys, and offers another way to express what is difficult to say.',
      'Proponemos el taller de quilting como un dispositivo epistémico: una situación diseñada en la que el hacer con materiales textiles, las imágenes y la conversación producen conocimiento sobre la experiencia de un desastre. Complementa la entrevista y la encuesta, y ofrece otra vía para expresar lo que es difícil de decir.']
  ],
  phasesH: ['Phases', 'Fases'],
  phases: [
    [['Connect', 'Conectar'], ['Summer 2025', 'Verano de 2025'], ['We met with community organizations in western North Carolina and built four partnerships. Their advice shaped every workshop that followed.', 'Nos reunimos con organizaciones comunitarias del oeste de Carolina del Norte y construimos cuatro alianzas. Sus aportes dieron forma a todos los talleres.']],
    [['Co-create', 'Cocrear'], ['October 2025 to March 2026', 'Octubre de 2025 a marzo de 2026'], ['We designed and held six workshops, adapted to each community, with 79 participants.', 'Diseñamos y realizamos seis talleres, adaptados a cada comunidad, con 79 participantes.']],
    [['Share', 'Compartir'], ['Underway', 'En curso'], ['The squares are being joined into five quilts for a transmedia exhibition that brings them together with digital stories. We are preparing to apply to exhibition venues. We plan to return to the communities so that makers can confirm, extend or contest our readings.', 'Los cuadros se están uniendo en cinco quilts para una exposición transmedia que los reúne con relatos digitales. Nos estamos preparando para presentar la propuesta a espacios de exposición. Planeamos volver a las comunidades para que los autores confirmen, amplíen o cuestionen nuestras lecturas.']]
  ],
  framesH: ['Framework', 'Marco conceptual'],
  frames: [
    [['Sensitive mapping', 'Cartografía sensible'], ['Maps can hold feelings as well as locations. A square records how a person relates to a place.', 'Los mapas pueden contener emociones además de ubicaciones. Un cuadro registra cómo se relaciona una persona con un lugar.']],
    [['Participatory design', 'Diseño participativo'], ['Making by hand is a way to express experiences that are hard to put into words. Participants are the authors of what they make.', 'Hacer con las manos es una vía para expresar experiencias difíciles de poner en palabras. Los participantes son autores de lo que hacen.']],
    [['Trauma-informed design', 'Diseño informado por el trauma'], ['Each person decides what to tell, how to tell it and how much to share, which lowers the risk of harm in revisiting a painful event.', 'Cada persona decide qué contar, cómo contarlo y cuánto compartir, lo que reduce el riesgo de daño al volver sobre un hecho doloroso.']]
  ],
  careH: ['Consent and care', 'Consentimiento y cuidado'],
  care: ['Adults gave informed consent, and parents or caregivers consented for minors. Participants chose whether to present their square and whether to leave it with the project or keep it. Makers’ names are covered on this site.',
    'Los adultos dieron su consentimiento informado y, en el caso de los menores, lo otorgaron sus madres, padres o cuidadores. Cada participante decidió si presentaba su cuadro y si lo dejaba en el proyecto o se lo quedaba. En este sitio, los nombres de los autores están cubiertos.'],
  talksH: ['Presentations', 'Presentaciones'],
  talks: [
    ['2027', 'The Heart, the Mountain, and the House', ['50th Annual Appalachian Studies Association Conference (accepted)', '50th Annual Appalachian Studies Association Conference (aceptada)']],
    ['2026', 'Coser para contar: Lecciones metodológicas del taller Quilting for Community Recovery', ['Intersecciones 2026, Guadalajara, Mexico', 'Intersecciones 2026, Guadalajara, México']],
    ['2026', 'Making together after Helene: Quilting for Community Recovery in post-Hurricane Appalachia', ['49th Annual Appalachian Studies Association Conference, Marshall University, Huntington, WV', '49th Annual Appalachian Studies Association Conference, Marshall University, Huntington, WV']],
    ['2025', 'Quilting for Community Recovery: A trauma-informed textile mapping approach for post-Hurricane Appalachia', ['48th Annual Appalachian Studies Association Conference, Tennessee Tech University, Cookeville, TN', '48th Annual Appalachian Studies Association Conference, Tennessee Tech University, Cookeville, TN']]
  ],
  refsH: ['Sources', 'Fuentes'],
  refs: [
    ['Bloom, S. L., & Farragher, B. (2013). <i>Restoring sanctuary: A new operating system for trauma-informed systems of care</i>. Oxford University Press.'],
    ['Burt, E. L., & Atkinson, J. (2012). The relationship between quilting and wellbeing. <i>Journal of Public Health, 34</i>(1), 54–59.', 'https://doi.org/10.1093/pubmed/fdr041'],
    ['Caquard, S. (2013). Cartography I: Mapping narrative cartography. <i>Progress in Human Geography, 37</i>(1), 135–144.', 'https://doi.org/10.1177/0309132511423796'],
    ['Cheek, C., & Piercy, K. W. (2004). Quilting as age identity expression in traditional women. <i>The International Journal of Aging and Human Development, 59</i>(4), 321–337.', 'https://doi.org/10.2190/T1R0-D8TW-ML6Y-VYYL'],
    ['Olmedo, É. (2018). Textile maps: Using sensitive mapping for crossovers between academic and vernacular worlds in the Sidi Yusf working-class neighbourhood in Marrakech. In kollektiv orangotango+ (Ed.), <i>This is not an atlas</i> (pp. 264–267). transcript Verlag.', 'https://doi.org/10.14361/9783839445198'],
    ['Pittman, J. (2024, November 22). Asheville restores drinking water 53 days after Hurricane Helene – but not all are ready to sip. <i>The Guardian</i>.', 'https://www.theguardian.com/us-news/2024/nov/22/asheville-drinking-water-hurricane-helene'],
    ['Roberson, R. H. (Ed.). (1988). <i>North Carolina quilts</i>. University of North Carolina Press.'],
    ['Sánchez-Aldana, E., Bustamante Duarte, A., Tafur Victoria, M., & González, M. P. (2025). Territory(ies)-Body(ies): Textiles and embodied experiences that produce maps. <i>TEXTILE, 23</i>, 1–15.', 'https://doi.org/10.1080/14759756.2025.2524885'],
    ['Segalo, P. (2014). Embroidery as narrative: Black South African women’s experiences of suffering and healing. <i>Agenda, 28</i>(1), 44–53.', 'https://doi.org/10.1080/10130950.2014.872831'],
    ['Substance Abuse and Mental Health Services Administration. (2014). <i>SAMHSA’s concept of trauma and guidance for a trauma-informed approach</i> (HHS Publication No. [SMA] 14-4884). U.S. Department of Health and Human Services.']
  ]
};

export const TEAM = {
  h: ['Team', 'Equipo'],
  p: ['Three universities and four community organizations made this project together, between the Andes and the Appalachians.',
    'Tres universidades y cuatro organizaciones comunitarias hicieron este proyecto en conjunto, entre los Andes y los Apalaches.'],
  people: [
    { img: 'andres', n: 'Andrés Téllez, PhD', mail: 'fatellez@ncsu.edu', link: 'https://www.linkedin.com/in/andrestellez/',
      r: ['Assistant Professor of Design Studies, North Carolina State University', 'Profesor asistente de Estudios de Diseño, North Carolina State University'],
      t: ['Andrés Téllez is a designer, researcher and educator. His research sits at the intersection of design, education and technology, and includes textile-based participatory methods for community engagement. Before joining NC State in 2024, he taught at Appalachian State University, where he developed a scholarly interest in Appalachian culture. He holds a PhD in Design from NC State, and a Master in Education and a Bachelor in Industrial Design from Universidad de los Andes in Bogotá.',
        'Andrés Téllez es diseñador, investigador y educador. Su investigación se ubica en la intersección entre el diseño, la educación y la tecnología, e incluye métodos participativos textiles para el trabajo con comunidades. Antes de llegar a NC State en 2024, enseñó en Appalachian State University, donde nació su interés académico por la cultura apalache. Es Ph.D. en Diseño de NC State, y magíster en Educación y diseñador industrial de la Universidad de los Andes, en Bogotá.'] },
    { img: 'isabel', n: 'Isabel Arteaga-Arredondo, PhD', mail: 'iarteaga@uniandes.edu.co',
      r: ['Associate Professor, Faculty of Architecture and Design, Universidad de los Andes', 'Profesora asociada, Facultad de Arquitectura y Diseño, Universidad de los Andes'],
      t: ['Isabel Arteaga-Arredondo’s research joins architecture and urbanism, with a focus on how urban transformations align with the needs of society. She studies urban growth, public space and urban quality of life. Her interest in textiles led her to study Appalachian quilts and material culture. She was a visiting scholar at NC State in summer 2025, when the project’s partnerships were built, and co-facilitated its 2026 workshops.',
        'La investigación de Isabel Arteaga-Arredondo une la arquitectura y el urbanismo, con énfasis en cómo las transformaciones urbanas responden a las necesidades de la sociedad. Estudia el crecimiento urbano, el espacio público y la calidad de vida urbana. Su interés por los textiles la llevó a estudiar los quilts apalaches y la cultura material. Fue investigadora visitante en NC State en el verano de 2025, cuando se construyeron las alianzas del proyecto, y cofacilitó los talleres de 2026.'] },
    { img: 'nicole', n: 'Nicole Villarreal, PhD', mail: 'villarrealn@appstate.edu',
      r: ['Assistant Professor and Interim Director of Apparel Design & Merchandising, Appalachian State University', 'Profesora asistente y directora interina de Apparel Design & Merchandising, Appalachian State University'],
      t: ['Nicole Villarreal is an apparel designer, researcher and educator whose work brings together textile history, material practice and digital technologies. Her research focuses on preserving and reinterpreting historic costume, including 3D apparel simulation to digitize significant garments. She brings expertise in quilting, garment construction and costume history to the project. Nicole has a PhD in Textile Technology Management from NC State University’s Wilson College of Textiles.',
        'Nicole Villarreal es diseñadora de indumentaria, investigadora y educadora. Su trabajo reúne la historia textil, la práctica material y las tecnologías digitales. Investiga la preservación y reinterpretación del vestuario histórico, incluida la simulación 3D para digitalizar prendas significativas. Aporta al proyecto su experiencia en quilting, construcción de prendas e historia del vestuario. Nicole tiene un doctorado en Textile Technology Management del Wilson College of Textiles de NC State University.'] }
  ],
  partnersH: ['Community partners', 'Organizaciones aliadas'],
  partners: [
    ['Colaborativa La Milpa', 'Asheville', ['A coalition of organizations that supports the city’s Hispanic community.', 'Una coalición de organizaciones que apoya a la comunidad hispana de la ciudad.']],
    [['Watauga County Public Library', 'Biblioteca Pública del Condado de Watauga'], 'Boone', ['The county library hosted the Boone workshop.', 'La biblioteca del condado acogió el taller de Boone.']],
    ['Partnership for Appalachian Girls’ Education (PAGE)', 'Marshall', ['An organization that prepares girls in rural Appalachia to be leaders.', 'Una organización dedicada a formar como líderes a niñas de zonas rurales de los Apalaches.']],
    ['The Industrial Commons', 'Morganton', ['Hosted two sessions with students in its TOSS Studio.', 'Acogió dos sesiones con estudiantes en su TOSS Studio.']]
  ],
  thanksH: ['Acknowledgments', 'Agradecimientos'],
  thanks: ['We thank the 79 people who took part and shared their stories, our four partner organizations for co-designing and hosting the sessions, and Amelia Téllez-Hernández, project assistant.',
    'Agradecemos a las 79 personas que participaron y compartieron sus historias, a las cuatro organizaciones aliadas por codiseñar y acoger las sesiones, y a Amelia Téllez-Hernández, asistente del proyecto.'],
  fundH: ['Funding', 'Financiamiento'],
  fund: ['Research startup funds from the College of Design at North Carolina State University, awarded to Andrés Téllez, and travel funds from the Faculty of Architecture and Design at Universidad de los Andes, awarded to Isabel Arteaga-Arredondo.',
    'Fondos de investigación (startup research funds) otorgados a Andrés Téllez por el College of Design de North Carolina State University, y fondos de viaje otorgados a Isabel Arteaga-Arredondo por la Facultad de Arquitectura y Diseño de la Universidad de los Andes.'],
  citeH: ['How to cite', 'Cómo citar'],
  cite: ['Téllez, F. A., Arteaga-Arredondo, I., & Villarreal, N. (2026). <i>Quilting for Community Recovery</i> [Research-creation project]. https://go.ncsu.edu/quilting',
    'Téllez, F. A., Arteaga-Arredondo, I. y Villarreal, N. (2026). <i>Quilting for Community Recovery</i> [Proyecto de investigación-creación]. https://go.ncsu.edu/quilting'],
  aboutH: ['About this site', 'Sobre este sitio'],
  about: ['The descriptions of the squares and the working translations of the makers’ words were drafted with Claude (Anthropic). The makers’ original words are always shown first.',
    'Las descripciones de los cuadros y las traducciones de trabajo de las palabras de los autores se redactaron con Claude (Anthropic). Las palabras originales de los autores siempre aparecen primero.']
};

export const ROOM = {
  h: ['Virtual gallery', 'Galería virtual'],
  help: ['Drag to look around. Use the arrow keys or the buttons to move. Select a square to read about it.', 'Arrastra para mirar alrededor. Usa las flechas del teclado o los botones para moverte. Selecciona un cuadro para leer sobre él.'],
  note: ['A virtual preview of the working layouts, not the planned exhibition.', 'Una vista virtual de las composiciones de trabajo, no de la exposición prevista.'],
  loading: ['Loading the gallery', 'Cargando la galería'],
  fail: ['This device or browser can’t show the 3D room. You can see the same quilts on the quilts page.', 'Este dispositivo o navegador no puede mostrar la sala 3D. Puedes ver los mismos quilts en la página de quilts.'],
  overview: ['Whole room', 'Toda la sala'],
  exit: ['Leave the gallery', 'Salir de la galería'],
  vr: ['Enter VR', 'Entrar en RV'],
  nextQ: ['Next quilt', 'Quilt siguiente'], prevQ: ['Previous quilt', 'Quilt anterior']
};
