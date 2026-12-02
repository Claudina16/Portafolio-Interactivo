export interface ConceptBlock {
  title: string;
  description: string;
  items?: string[];
}

export interface SessionDynamic {
  name: string;
  purpose: string;
  steps: string[];
}

export interface MediaAttachment {
  id: string;
  type: 'image' | 'video' | 'audio' | 'pdf';
  title: string;
  url: string;
  caption?: string;
}

export interface SessionItem {
  id: string;
  number: number;
  moduleId: number;
  title: string;
  subtitle: string;
  spiritFocus: string;
  summary: string;
  quote: string;
  illustration: string;
  illustrationCaption: string;
  infographic: string;
  infographicTitle: string;
  secondaryInfographic?: string;
  secondaryInfographicTitle?: string;
  videoUrl?: string;
  videoTitle?: string;
  pdfUrl?: string;
  pdfLabel?: string;
  concepts: ConceptBlock[];
  dynamics: SessionDynamic[];
  extraMedia?: MediaAttachment[];
}

export interface ModuleItem {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  illustration: string;
  sessionNumbers: number[];
}

export interface ThinkingHat {
  id: string;
  name: string;
  colorHex: string;
  textHex: string;
  borderHex: string;
  focus: string;
  attitude: string;
  guidingQuestions: string[];
  examplePhrase: string;
}

export interface ScamperStep {
  letter: string;
  verb: string;
  question: string;
  examples: Record<string, string>;
}

export interface CreativityTool {
  id: string;
  number: string;
  name: string;
  authorOrOrigin: string;
  phase: 'Divergente' | 'Convergente' | 'Mixto';
  summary: string;
  howToApply: string;
}

export interface MunicipalManagement {
  id: string;
  name: string;
  leader: string;
  mandate: string;
  highlights: string[];
  dependencies: string[];
  citizenChannel: string;
  pdfUrl: string;
}

export interface InstitutionItem {
  name: string;
  acronym: string;
  category:
    | 'Medio ambiente'
    | 'Mujeres y autonomía'
    | 'Desarrollo social'
    | 'Cultura'
    | 'Emprendimiento y voluntariado';
  focus: string;
  contact: string;
}

export interface SemaforoZone {
  id: 'verde' | 'amarilla' | 'roja';
  label: string;
  statusTag: string;
  subtitle: string;
  colorHex: string;
  bgTintHex: string;
  pillars: { title: string; detail: string }[];
  warningSignals: string[];
  actionStep: string;
}

export const HERO_ILLUSTRATION =
  '/src/assets/images/hero_diplomado_creatividad_1796183232939.jpg';

export const MASTER_VISUALS = {
  rutaFormativa: '/assets/aistudio/Ruta_Formativa_EFCI___ndice_General_44f2bdde.png',
  mindMap: '/assets/aistudio/NotebookLM_Mind_Map_98f680e2.png',
};

export const MODULES: ModuleItem[] = [
  {
    id: 1,
    code: 'Módulo 01',
    title: 'Identidad, Liderazgo y Orígenes',
    subtitle: 'El Yo y las Raíces',
    description:
      'Fortalece la autoestima, el reconocimiento de derechos humanos y la conexión con la historia territorial de Guatemala para liderar desde el ser.',
    accentHex: '#0E5A5A',
    illustration: '/src/assets/images/modulo_raices_identidad_1796183234155.jpg',
    sessionNumbers: [1, 2, 3],
  },
  {
    id: 2,
    code: 'Módulo 02',
    title: 'Desarrollo Creativo y Comunicación',
    subtitle: 'Transformando desde el SER',
    description:
      'Despierta el pensamiento divergente, vence bloqueos creativos, practica las 7 Cs de la comunicación asertiva y gestiona talentos en equipo.',
    accentHex: '#C84B31',
    illustration: '/src/assets/images/modulo_liderazgo_comunicacion_1796183235906.jpg',
    sessionNumbers: [4, 5, 6, 7],
  },
  {
    id: 3,
    code: 'Módulo 03',
    title: 'Ciudadanía y Facilitación Avanzada',
    subtitle: 'Contextualización e Innovación',
    description:
      'Analiza la realidad nacional con sentido crítico y domina metodologías como Seis Sombreros, SCAMPER y modelos de emprendimiento con impacto.',
    accentHex: '#B45309',
    illustration: '/src/assets/images/modulo_pensamiento_creativo_1796183235375.jpg',
    sessionNumbers: [8, 9, 10],
  },
  {
    id: 4,
    code: 'Módulo 04',
    title: 'Gestión Pública Municipal',
    subtitle: 'Articulación e Inserción Institucional',
    description:
      'Conecta las necesidades comunitarias con las 5 gerencias de la Municipalidad de Guatemala y los canales de participación ciudadana.',
    accentHex: '#1D4ED8',
    illustration: '/src/assets/images/modulo_ciudadania_ciudad_1796183236526.jpg',
    sessionNumbers: [11],
  },
  {
    id: 5,
    code: 'Módulo 05',
    title: 'Microproyectos y Sostenibilidad',
    subtitle: 'Acción Comunitaria, Empleo y Cuidado',
    description:
      'Diseña microproyectos con metas SMART, articula alianzas institucionales, optimiza tu empleabilidad y promueve relaciones seguras.',
    accentHex: '#047857',
    illustration: '/src/assets/images/modulo_microproyectos_impacto_1796183236458.jpg',
    sessionNumbers: [12, 13, 14],
  },
];

export const SESSIONS: SessionItem[] = [
  {
    id: 'sesion-01',
    number: 1,
    moduleId: 1,
    title: 'Identidad, Autoestima y Liderazgo Personal',
    subtitle: 'Del Hacer al Ser como punto de partida',
    spiritFocus: 'Autoconocimiento y dignidad humana',
    summary:
      'Inicia el recorrido formativo reconociendo que toda facilitadora transforma su entorno primero desde su propia identidad. Se explora la Escalera de la Autoestima, los derechos humanos como base irrenunciable y el liderazgo democrático frente al autocrático.',
    quote:
      'La verdadera transformación comunitaria comienza cuando pasamos de actuar por inercia a liderar desde la conciencia de quiénes somos.',
    illustration: '/src/assets/images/modulo_raices_identidad_1796183234155.jpg',
    illustrationCaption: 'Metáfora de raíces profundas e identidad floreciente',
    infographic: '/assets/aistudio/Identidad_y_liderazgo_personal_06e78402.png',
    infographicTitle: 'Infografía: Identidad y Liderazgo Personal',
    concepts: [
      {
        title: 'Escalera de la Autoestima',
        description: 'Cinco peldaños ascendentes que consolidan el valor personal:',
        items: [
          'Autoconocimiento: identificar emociones, fortalezas y límites propios.',
          'Autoconcepto: creencias que construimos sobre nuestras capacidades.',
          'Autoevaluación: criterio justo sobre lo que aporta bienestar o desgaste.',
          'Autoaceptación: abrazar la historia personal sin juicios paralizantes.',
          'Autorrespeto: defender la propia dignidad y cuidar necesidades reales.',
        ],
      },
      {
        title: 'Derechos Humanos y Liderazgo',
        description:
          'Los derechos son innatos, irrenunciables y obligatorios. El liderazgo democrático invita a participar y escuchar, superando modelos autocráticos.',
        items: [
          'Paradigma del Hacer al Ser: no solo ejecutar tareas, sino inspirar sentido.',
          'Construcción ética de acuerdos desde la igualdad de dignidad.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Mapa de Mi Escalera Interior',
        purpose: 'Identificar en qué peldaño de la autoestima necesita fortalecerse cada participante.',
        steps: [
          'Dibujar los cinco peldaños y ubicar un logro real en cada nivel.',
          'Formular una afirmación de autorrespeto compartida en círculo de escucha.',
        ],
      },
    ],
  },
  {
    id: 'sesion-02',
    number: 2,
    moduleId: 1,
    title: 'Liderazgo Femenino y Orígenes',
    subtitle: 'Referentes históricos y cohesión grupal',
    spiritFocus: 'Fórmula del empoderamiento integral',
    summary:
      'Analiza cinco estilos de liderazgo y profundiza en el rol histórico de las mujeres en la ciencia, los derechos humanos y la innovación social, culminando en la fórmula integradora del empoderamiento femenino.',
    quote: 'Tu historia te prepara para el camino a seguir.',
    illustration: '/src/assets/images/modulo_raices_identidad_1796183234155.jpg',
    illustrationCaption: 'Árbol simbólico que honra la herencia y abre nuevas rutas',
    infographic: '/assets/aistudio/Infograf_a_sobre_liderazgo_y_or_genes_bb7a2064.png',
    infographicTitle: 'Infografía: Sesión 2 — Liderazgo y Orígenes',
    concepts: [
      {
        title: 'Estilos y Cualidades de Liderazgo',
        description: 'Distinción práctica entre conducción democrática, transformacional, proactiva, autoritaria y permisiva.',
        items: [
          'Habilidades clave: escucha activa, empatía, honestidad y trabajo armónico.',
          'Referentes femeninos: Rigoberta Menchú (derechos y paz), Marie Curie (ciencia) y Karla Ruiz (emprendimiento e innovación).',
        ],
      },
      {
        title: 'Fórmula del Empoderamiento Integral',
        description: 'Ecuación central trabajada en la sesión para la autonomía de las mujeres:',
        items: [
          'Derechos + Autoestima + Habilidades = Empoderamiento Integral.',
          'Reconexión con el origen personal como motor de propósito colectivo.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'El Nudo Humano',
        purpose: 'Experimentar la cohesión grupal, el diálogo sin imposiciones y la resolución colaborativa.',
        steps: [
          'En círculo, cada participante toma dos manos distintas sin soltarse.',
          'Mediante escucha activa y coordinación, el equipo desenreda el nudo hasta abrir el círculo.',
        ],
      },
    ],
  },
  {
    id: 'sesion-03',
    number: 3,
    moduleId: 1,
    title: 'Mis Raíces y Visión a Futuro',
    subtitle: 'Identidad territorial guatemalteca y proyecto de vida',
    spiritFocus: 'Del legado ancestral al horizonte a 10 años',
    summary:
      'Sitúa la labor de la facilitadora dentro de la riqueza pluricultural de Guatemala (4 pueblos, 25 idiomas, 22 departamentos y 340 municipios) y traduce esa raíz en un plan de futuro tangible a 1, 3, 5 y 10 años.',
    quote: 'Que todos se levanten, que nadie se quede atrás. — Popol Vuh',
    illustration: '/src/assets/images/modulo_raices_identidad_1796183234155.jpg',
    illustrationCaption: 'Tejidos territoriales y horizonte compartido de Guatemala',
    infographic: '/assets/aistudio/Mis_Ra_ces_y_Visi_n_Futura_c5d9e8fe.png',
    infographicTitle: 'Infografía: Mis Raíces y Visión Futura',
    concepts: [
      {
        title: 'Contexto Territorial y Memoria Histórica',
        description: 'Guatemala (108,889 km²) vista desde sus pueblos, idiomas e hitos cívicos y culturales.',
        items: [
          'Hitos clave: 1524, 1821, conflicto armado (1960–1996) y Acuerdos de Paz.',
          'Legado Nobel: Miguel Ángel Asturias (1967) y Rigoberta Menchú (1993).',
          'Pilares del desarrollo sostenible: Sociedad, Ambiente y Economía.',
        ],
      },
      {
        title: 'Arquitectura del Futuro Personal',
        description: 'Instrumentos proyectivos para pasar del deseo a compromisos medibles:',
        items: [
          'Visualización guiada a 5 años.',
          'Línea del Futuro con hitos a 1, 3 y 5 años.',
          'Carta Personal dirigida a sí misma a 10 años.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Mi Árbol de Vida',
        purpose: 'Integrar origen, capacidades presentes y metas comunitarias en una narrativa visual.',
        steps: [
          'Raíces: valores familiares, lengua e historia de origen.',
          'Tronco: fortalezas y aprendizajes que sostienen el presente.',
          'Hojas y frutos: logros deseados y aportes para la comunidad.',
        ],
      },
    ],
  },
  {
    id: 'sesion-04',
    number: 4,
    moduleId: 2,
    title: 'Iniciación a la Creatividad',
    subtitle: 'Pensamiento divergente y superación de bloqueos',
    spiritFocus: 'Imaginar sin autocensura antes de juzgar',
    summary:
      'Desmitifica la creatividad como un don exclusivo para mostrarla como una capacidad entrenable. Contrasta pensamiento divergente y convergente, revisa los 4 bloqueos de Amabile y activa la imaginación en taller.',
    quote:
      'La imaginación es la base de toda actividad creadora que permite transformar la realidad cotidiana.',
    illustration: '/src/assets/images/modulo_pensamiento_creativo_1796183235375.jpg',
    illustrationCaption: 'Prisma de ideas divergentes desplegándose en nuevas posibilidades',
    infographic: '/assets/aistudio/Gu_a_secuencial_de_facilitaci_n_creativa_4d148f10.png',
    infographicTitle: 'Infografía: Guía Secuencial de Facilitación Creativa',
    pdfUrl: '/assets/aistudio/Ecosistema_del_Pensamiento_Creativo_697021b1.pdf',
    pdfLabel: 'Ecosistema del Pensamiento Creativo (PDF)',
    concepts: [
      {
        title: 'Cuatro Dimensiones de la Creatividad',
        description: 'Evolución desde Guilford, Barron y Csikszentmihalyi hacia indicadores observables:',
        items: [
          'Fluidez: generar gran cantidad de ideas en poco tiempo.',
          'Flexibilidad: cambiar de enfoque o categoría con agilidad.',
          'Originalidad: proponer asociaciones poco frecuentes y frescas.',
          'Elaboración: detallar y enriquecer una idea hasta hacerla viable.',
        ],
      },
      {
        title: 'Los 4 Bloqueos Creativos (Amabile, 1996)',
        description: 'Obstáculos que frenan la ideación grupal y cómo desactivarlos:',
        items: [
          'Cognitivos: rigidez mental y exceso de juicio temprano.',
          'Emocionales: miedo al ridículo, al error o a la crítica.',
          'Culturales: creencias del tipo "siempre se ha hecho así".',
          'Ambientales: espacios rígidos o climas de poca confianza.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Pareja Dispareja, Perspectiva de un Objeto y Restaurante Creativo',
        purpose: 'Entrenar la flexibilidad asociativa y romper bloqueos bajo presión lúdica.',
        steps: [
          'Reimaginar usos insólitos para un objeto cotidiano desde perspectivas nuevas.',
          'Diseñar en equipo un "Restaurante Creativo" resolviendo restricciones inesperadas.',
        ],
      },
    ],
  },
  {
    id: 'sesion-05',
    number: 5,
    moduleId: 2,
    title: 'Liderazgo Creativo y Tres Caminos del Ser',
    subtitle: 'Aprendizaje del error y cambio de paradigma',
    spiritFocus: 'Conocimiento, Amor y Poder al servicio común',
    summary:
      'Explora cómo una facilitadora transforma espacios desde el SER, resignificando el error como insumo de aprendizaje y armonizando los tres arquetipos de acción: Conocimiento, Amor y Poder.',
    quote: 'La paz comienza con una sonrisa. — Camino del Amor',
    illustration: '/src/assets/images/modulo_liderazgo_comunicacion_1796183235906.jpg',
    illustrationCaption: 'Círculo de liderazgo consciente conectado por la escucha',
    infographic: '/assets/aistudio/Liderazgo_creativo_y_comunicaci_n_asertiva_64dbd1fe.png',
    infographicTitle: 'Infografía: Liderazgo Creativo y Comunicación Asertiva',
    concepts: [
      {
        title: 'Los Tres Caminos del Liderazgo',
        description: 'Equilibrio entre tres dimensiones complementarias en la facilitación:',
        items: [
          'Camino del Conocimiento: rigor, curiosidad intelectual y apertura al aprendizaje continuo.',
          'Camino del Amor: calidez humana, vínculo genuino y paz en el trato diario.',
          'Camino del Poder ("Trata bien a los nerds"): capacidad de movilizar recursos y respetar el talento técnico.',
        ],
      },
      {
        title: 'Aprendizaje del Error y Ciudades Creativas',
        description:
          'Replanteamiento del fallo como retroalimentación segura y enfoque en ciudades inclusivas bajo un modelo policéntrico.',
      },
    ],
    dynamics: [
      {
        name: 'Galería del Error Fértil',
        purpose: 'Convertir experiencias difíciles en aprendizajes replicables para el grupo.',
        steps: [
          'Cada participante comparte un tropiezo pasado y qué habilidad nació de él.',
          'El grupo identifica qué camino (Conocimiento, Amor o Poder) predominó en la solución.',
        ],
      },
    ],
  },
  {
    id: 'sesion-06',
    number: 6,
    moduleId: 2,
    title: 'Comunicación Asertiva y Las 7 Cs',
    subtitle: 'Claridad, respeto y escucha sin suposiciones',
    spiritFocus: 'Expresar ideas firmes con empatía',
    summary:
      'Diferencia los estilos pasivo, agresivo y asertivo en la mediación comunitaria, entrena la escucha activa libre de suposiciones y aplica las 7 Cs de la comunicación efectiva en mensajes reales.',
    quote:
      'Comunicar asertivamente es defender tus ideas y derechos respetando siempre la dignidad de quien escucha.',
    illustration: '/src/assets/images/modulo_liderazgo_comunicacion_1796183235906.jpg',
    illustrationCaption: 'Ondas armónicas de diálogo claro y asertivo',
    infographic: '/assets/aistudio/Comunicaci_n_Asertiva_y_Liderazgo_Creativo_fe3ad954.png',
    infographicTitle: 'Infografía: Comunicación Asertiva y Liderazgo Creativo',
    videoUrl: '/assets/aistudio/Las_7_Cs_de_la_comunicaci_n_efectiva_b1bf8427.mp4',
    videoTitle: 'Cápsula audiovisual: Las 7 Cs de la comunicación efectiva',
    concepts: [
      {
        title: 'Las 7 Cs de la Comunicación Efectiva',
        description: 'Siete criterios prácticos para redactar convocatorias, mensajes y acuerdos:',
        items: [
          'Clara: propósito inmediato y sin ambigüedades.',
          'Concisa: directa al punto, evitando rodeos innecesarios.',
          'Coherente: flujo lógico entre ideas y tono.',
          'Concreta: respaldada por datos, fechas y hechos específicos.',
          'Completa: responde qué, quién, cuándo, dónde y para qué.',
          'Cortés: respetuosa, constructiva e inclusiva.',
          'Correcta: lenguaje preciso, sin errores ni suposiciones.',
        ],
      },
      {
        title: 'Estilos de Interacción',
        description:
          'Contraste práctico entre conducta pasiva (cede sus derechos), agresiva (invade al otro) y asertiva (expresa en primera persona desde el respeto mutuo).',
      },
    ],
    dynamics: [
      {
        name: 'Reescritura de Mensajes con las 7 Cs',
        purpose: 'Transformar comunicados confusos o tensos en mensajes comunitarios claros y asertivos.',
        steps: [
          'Analizar una invitación vecinal ambigua o un conflicto de horarios.',
          'Reescribir el mensaje verificando una a una las 7 Cs antes de presentarlo.',
        ],
      },
    ],
  },
  {
    id: 'sesion-07',
    number: 7,
    moduleId: 2,
    title: 'Dinámicas de Grupo y Gestión de Talentos',
    subtitle: 'Del grupo autónomo al equipo de alto impacto',
    spiritFocus: 'Complementariedad de talentos Rojo, Azul y Amarillo',
    summary:
      'Diferencia entre sumar esfuerzos individuales y construir sinergia real de equipo. Introduce la tipología de gestión creativa de talentos (Rojo, Azul y Amarillo) para asignar roles según fortalezas naturales.',
    quote:
      'Cuando cada talento encuentra su lugar en el equipo, la diversidad deja de ser fricción y se vuelve potencia creativa.',
    illustration: '/src/assets/images/modulo_liderazgo_comunicacion_1796183235906.jpg',
    illustrationCaption: 'Complementariedad de talentos en equipos de facilitación',
    infographic: '/assets/aistudio/NotebookLM_Mind_Map_98f680e2.png',
    infographicTitle: 'Mapa Mental General EFCI: Integración de Talentos y Sesiones',
    secondaryInfographic: '/assets/aistudio/Ruta_Formativa_EFCI___ndice_General_44f2bdde.png',
    secondaryInfographicTitle: 'Ruta Formativa EFCI — Índice General',
    concepts: [
      {
        title: 'Grupo Autónomo vs. Equipo Colaborativo',
        description:
          'Mientras un grupo comparte espacio y tareas paralelas, un equipo articula propósito compartido, confianza y responsabilidad mutua.',
      },
      {
        title: 'Gestión Creativa de Talentos por Color',
        description: 'Complementariedad funcional dentro de talleres y microproyectos:',
        items: [
          'Talento Rojo (Impulso y Acción): dinamiza, toma decisiones rápidas y mueve al equipo hacia la meta.',
          'Talento Azul (Estructura y Análisis): organiza datos, procesos, cronogramas y control de calidad.',
          'Talento Amarillo (Ideación y Vínculo): aporta entusiasmo, creatividad, optimismo y cohesión humana.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Armado de Células Tricolor',
        purpose: 'Experimentar cómo cambian los resultados cuando se equilibran los tres talentos.',
        steps: [
          'Autodiagnosticar el talento predominante y el talento complementario de cada integrante.',
          'Resolver un reto breve asignando roles de impulso (Rojo), estructura (Azul) e ideación (Amarillo).',
        ],
      },
    ],
  },
  {
    id: 'sesion-08',
    number: 8,
    moduleId: 3,
    title: 'Realidad Nacional y Participación Ciudadana',
    subtitle: 'Lectura crítica del entorno y acción cívica',
    spiritFocus: 'Ciudadanía activa y no partidaria',
    summary:
      'Invita a responder "¿Qué Guatemala veo?" desde las dimensiones social, cultural, económica, política e institucional. Promueve una ciudadanía corresponsable que supera el conformismo y la crítica pasiva.',
    quote:
      'La participación ciudadana realista transforma la queja aislada en propuestas organizadas con impacto vecinal.',
    illustration: '/src/assets/images/modulo_ciudadania_ciudad_1796183236526.jpg',
    illustrationCaption: 'Participación vecinal organizada para transformar el entorno urbano',
    infographic: '/assets/aistudio/Realidad_Nacional_y_Participaci_n_Ciudadana_da457996.png',
    infographicTitle: 'Infografía: Realidad Nacional y Participación Ciudadana',
    concepts: [
      {
        title: 'Las 4 Dimensiones de "¿Qué Guatemala veo?"',
        description: 'Diagnóstico integral para fundamentar proyectos con pertinencia local:',
        items: [
          'Dimensión Social: acceso a educación, salud, seguridad y redes de cuidado.',
          'Dimensión Cultural: convivencia intercultural, patrimonio y tradiciones vivas.',
          'Dimensión Económica: empleo digno, economía local y emprendimiento femenino.',
          'Dimensión Política e Institucional: transparencia, espacios vecinales e incidencia.',
        ],
      },
      {
        title: 'Ciudadanía Activa No Partidaria',
        description:
          'Ejercicio consciente de derechos y deberes cívicos en mesas de diálogo, comités comunitarios y contraloría social constructiva.',
      },
    ],
    dynamics: [
      {
        name: 'El Cangrejo al Cubo',
        purpose: 'Reflexionar críticamente sobre conductas que frenan el avance colectivo y cómo sustituirlas por apoyo mutuo.',
        steps: [
          'Representar cómo el individualismo impide salir del "cubo" de los problemas comunes.',
          'Construir acuerdos de sororidad y colaboración donde el avance de una impulsa a todas.',
        ],
      },
    ],
  },
  {
    id: 'sesion-09',
    number: 9,
    moduleId: 3,
    title: 'Facilitación, Creatividad e Innovación',
    subtitle: 'Ecosistema del pensamiento, 4 Ps, SCAMPER y 6 Sombreros',
    spiritFocus: 'Catalizadora ética de procesos grupales',
    summary:
      'Sesión medular del método EFCI. Distingue creatividad (pensar) de innovación (hacer valor real), presenta las 4 Ps, supera el "Mitote" mental y entrena herramientas concretas junto al Código Ético de la Facilitadora.',
    quote:
      'Facilitar no es dar todas las respuestas: es crear las condiciones para que el grupo descubra su propia genialidad.',
    illustration: '/src/assets/images/modulo_pensamiento_creativo_1796183235375.jpg',
    illustrationCaption: 'Caja de herramientas creativas: prismas, sombreros y mapas mentales',
    infographic: '/assets/aistudio/Facilitaci_n__creatividad_e_innovaci_n_745f8418.png',
    infographicTitle: 'Infografía: Facilitación, Creatividad e Innovación (Sesión 9)',
    pdfUrl: '/assets/aistudio/Herramientas_para_lacreatividad__2__bed38451.pdf',
    pdfLabel: 'Manual Dinámico Vol. 2: 10 Herramientas (PDF)',
    concepts: [
      {
        title: 'Creatividad vs. Innovación y las 4 Ps',
        description: 'Creatividad genera ideas nuevas; Innovación las convierte en soluciones reales:',
        items: [
          'Persona: habilidades, curiosidad y apertura de quien crea.',
          'Ambiente: clima psicológico y físico que habilita el diálogo.',
          'Proceso: métodos divergentes y convergentes sin "mitote" ni autocensura.',
          'Producto: solución tangible que aporta valor a la comunidad.',
        ],
      },
      {
        title: 'Código Ético del Facilitador',
        description: 'Cuatro pilares que guían cada intervención en comunidad:',
        items: [
          'Sencillez: lenguaje accesible sin protagonismos egoicos.',
          'Empoderamiento del grupo: ceder la voz y fortalecer la confianza individual.',
          'Compartir conocimientos: democratizar herramientas prácticas.',
          'Asegurar comprensión: validar objetivos y acuerdos claros.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Laboratorio de SCAMPER y Seis Sombreros',
        purpose: 'Aplicar pensamiento paralelo y transformación sistemática sobre un reto local.',
        steps: [
          'Generar alternativas divergentes aplicando los verbos S-C-A-M-P-E-R.',
          'Evaluar la viabilidad colectiva rotando por los seis sombreros de Edward de Bono.',
        ],
      },
    ],
  },
  {
    id: 'sesion-10',
    number: 10,
    moduleId: 3,
    title: 'Emprendedores Empresariales, Sociales y Culturales',
    subtitle: 'Modelos de impacto en el ecosistema guatemalteco',
    spiritFocus: 'Convertir oportunidades en valor sostenible',
    summary:
      'Mapea perfiles emprendedores y los clasifica en impacto económico, social y cultural tomando casos reales de Guatemala. Integra los 6 Sombreros como lente evaluativa antes de lanzar un emprendimiento.',
    quote:
      'Emprender con propósito une la sostenibilidad financiera con el bienestar social y la identidad cultural.',
    illustration: '/src/assets/images/modulo_pensamiento_creativo_1796183235375.jpg',
    illustrationCaption: 'Cruce creativo entre propósito social, cultura y modelo de negocio',
    infographic: '/assets/aistudio/Tipos_y_perfiles_de_emprendimiento_d9aee1e2.png',
    infographicTitle: 'Infografía: Tipos y Perfiles de Emprendimiento',
    concepts: [
      {
        title: 'Cuatro Perfiles de Emprendimiento',
        description: 'Motivaciones y roles dentro de la economía local:',
        items: [
          'Por Oportunidad: detecta necesidades de mercado e innova con visión estratégica.',
          'Por Necesidad: surge para generar ingresos inmediatos ante retos económicos.',
          'Emprendedor Social: prioriza soluciones a problemáticas sociales o ambientales.',
          'Intraemprendedor: impulsa mejoras innovadoras dentro de organizaciones existentes.',
        ],
      },
      {
        title: 'Ecosistema de Referentes en Guatemala',
        description: 'Tres vías complementarias ilustradas con casos nacionales:',
        items: [
          'Empresarial: Xelapan, Saúl E. Méndez, Molvu.',
          'Social: Wakami, Ecofiltro.',
          'Cultural: Yagabo, Hasta el Cielo Store.',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Una Oportunidad, Seis Miradas',
        purpose: 'Validar una idea de emprendimiento combinando intuición, riesgos, datos y creatividad.',
        steps: [
          'Presentar una idea productiva local en 2 minutos.',
          'Pasarla por los 6 sombreros para depurar costos, impacto humano y diferenciadores.',
        ],
      },
    ],
  },
  {
    id: 'sesion-11',
    number: 11,
    moduleId: 4,
    title: 'Articulación Municipal e Institucional',
    subtitle: 'Las 5 Gerencias de la Municipalidad de Guatemala y ruta vecinal',
    spiritFocus: 'Gestión comunitaria estratégica ante el gobierno local',
    summary:
      'Descifra la estructura operativa de la Municipalidad de Guatemala a través de sus 5 gerencias, la cadena de valor público (COCODE → COMUDE → CODEDE) y los pasos precisos para canalizar solicitudes comunitarias.',
    quote:
      'Conocer la arquitectura institucional convierte a la facilitadora en puente efectivo entre vecinos y soluciones.',
    illustration: '/src/assets/images/modulo_ciudadania_ciudad_1796183236526.jpg',
    illustrationCaption: 'Ciudad sostenible articulada entre gerencias municipales y vecindarios',
    infographic: '/assets/aistudio/Las_5_gerencias_municipales_57dbf947.png',
    infographicTitle: 'Infografía: Las 5 Gerencias Municipales',
    secondaryInfographic: '/assets/aistudio/Gu_a_de_gesti_n_comunitaria_municipal_fa861b80.png',
    secondaryInfographicTitle: 'Guía Secuencial de Gestión Comunitaria Municipal',
    pdfUrl: '/assets/aistudio/GU_A_DE_INSTITUCIONES_a7f15205.pdf',
    pdfLabel: 'Guía de Instituciones Aliadas (PDF)',
    concepts: [
      {
        title: 'Arquitectura de las 5 Gerencias Municipales',
        description: 'Competencias directas al servicio de la ciudadanía:',
        items: [
          'Desarrollo Social: Dirección Municipal de la Mujer, 4 Casas de la Mujer, Munitec, Bus del Empleo y 70 cursos.',
          'Operaciones y Obras: mantenimiento vial, espacios públicos y respuesta rápida en 5 pasos.',
          'Administrativa (GMA): 11 dependencias, gestión por resultados (MCI/4DX) y ficha de articulación.',
          'Planificación: visión 250 años, Distritos de Oportunidad, 36 Vecindarios Prósperos y movilidad sostenible.',
          'Ejecutiva: relaciones públicas, cooperación internacional, competitividad y Bomberos Municipales.',
        ],
      },
      {
        title: 'Sistema de Consejos y Solicitud Efectiva',
        description:
          'Ruta de priorización desde COCODE comunitario hasta COMUDE y CODEDE, respondiendo 6 preguntas clave antes de presentar una gestión formal.',
      },
    ],
    dynamics: [
      {
        name: 'Simulación de Ficha de Articulación',
        purpose: 'Redactar una solicitud municipal clara indicando necesidad, ubicación, beneficiarios y gerencia competente.',
        steps: [
          'Identificar una problemática barrial real (iluminación, capacitación, espacio verde o seguridad vial).',
          'Completar las 6 preguntas clave de solicitud y asignar la gerencia o alcaldía auxiliar correspondiente.',
        ],
      },
    ],
  },
  {
    id: 'sesion-12',
    number: 12,
    moduleId: 5,
    title: 'Diseño de Microproyectos y Alianzas',
    subtitle: 'Ciclo de 5 pasos, metas SMART y directorio institucional',
    spiritFocus: 'Convertir ideas creativas en proyectos gestionables',
    summary:
      'Brinda una metodología concreta para estructurar microproyectos comunitarios desde el diagnóstico hasta la evaluación, integrando metas SMART, checklist de acercamiento institucional y mapeo de aliados.',
    quote:
      'Un microproyecto bien formulado habla el idioma de las alianzas y multiplica los recursos de la comunidad.',
    illustration: '/src/assets/images/modulo_microproyectos_impacto_1796183236458.jpg',
    illustrationCaption: 'Manos colectivas cultivando proyectos comunitarios sostenibles',
    infographic: '/assets/aistudio/Gu_a_de_Gesti_n_de_Microproyectos_e533d738.png',
    infographicTitle: 'Infografía: Guía de Gestión de Microproyectos',
    pdfUrl: '/assets/aistudio/GU_A_DE_INSTITUCIONES_a7f15205.pdf',
    pdfLabel: 'Directorio de Instituciones en Guatemala (PDF)',
    concepts: [
      {
        title: 'Ciclo de 5 Pasos del Microproyecto',
        description: 'Ruta secuencial para transformar necesidades locales en acción verificable:',
        items: [
          '1. Clasificación e Identificación: priorizar urgencia, alcance y viabilidad.',
          '2. Diseño de Perfil y Metas SMART: Específicas, Medibles, Alcanzables, Relevantes y con Tiempo.',
          '3. Organización y Ejecución: roles claros, cronograma y presupuesto transparente.',
          '4. Informe Final y Evaluación: evidencias fotográficas, indicadores y rendición de cuentas.',
          '5. Sostenibilidad y Agentes de Cambio: apropiación comunitaria a largo plazo.',
        ],
      },
      {
        title: 'Checklist de 9 Puntos para Alianzas',
        description:
          'Preparación previa para presentarse ante fundaciones, ministerios u ONG: carta formal, objetivos claros, contrapartida comunitaria y seguimiento ético.',
      },
    ],
    dynamics: [
      {
        name: 'Lienzo Rápido de Meta SMART',
        purpose: 'Aterrizar un sueño comunitario en un objetivo medible y presentable en una página.',
        steps: [
          'Definir población beneficiaria exacta, meta numérica y plazo de 90 días.',
          'Seleccionar 2 instituciones aliadas del directorio nacional compatibles con la causa.',
        ],
      },
    ],
  },
  {
    id: 'sesion-13',
    number: 13,
    moduleId: 5,
    title: 'Empleabilidad, Proyección y Prevención',
    subtitle: 'Ejes transversales de autonomía económica y bienestar',
    spiritFocus: 'Preparación laboral consciente y relaciones seguras',
    summary:
      'Cierra el diplomado integrando dos ejes fundamentales para la autonomía integral de las facilitadoras: herramientas modernas de empleabilidad (CV ATS, pitch de 30s, entrevistas) y prevención de violencias mediante el Semáforo del Riesgo.',
    quote:
      'El liderazgo sostenible protege tanto la independencia económica como la integridad emocional y relacional.',
    illustration: '/src/assets/images/modulo_microproyectos_impacto_1796183236458.jpg',
    illustrationCaption: 'Crecimiento autónomo con herramientas laborales y redes de cuidado',
    infographic: '/assets/aistudio/Gu_a_Secuencial_de_Empleabilidad_1d575529.png',
    infographicTitle: 'Infografía: Guía Secuencial de Empleabilidad',
    secondaryInfographic: '/assets/aistudio/Gu_a_de_Optimizaci_n_de_CV_0c74a239.png',
    secondaryInfographicTitle: 'Infografía: Guía de Optimización de CV (Reglas ATS)',
    pdfUrl: '/assets/aistudio/Herramientas_para_la_Busqueda_de_Empleo.__EFCI_09e3035b.pdf',
    pdfLabel: 'Herramientas para la Búsqueda de Empleo (PDF)',
    concepts: [
      {
        title: '4 Pilares de la Empleabilidad y CV ATS',
        description: 'Competencias clave y formato optimizado para sistemas de selección:',
        items: [
          'Pilares: Saber (conocimientos), Saber Ser (actitud), Saber Hacer (práctica) y Querer (motivación).',
          'Reglas ATS: archivo Nombre_Apellido_Puesto.pdf, diseño limpio sin tablas complejas y palabras clave del puesto.',
          'Pitch de 30 segundos y Carta de Presentación (respaldada por estadísticas de impacto: 77% / 72%).',
        ],
      },
      {
        title: 'Prevención Relacional: El Semáforo del Riesgo (RdR)',
        description:
          'Instrumento creado por Loretta Valle para identificar señales tempranas en vínculos personales y comunitarios desde la Zona Verde (respeto), Zona Amarilla (alertas) hasta la Zona Roja (peligro y acción).',
      },
    ],
    dynamics: [
      {
        name: 'Pitch de 30s + Respiración Cuadrada 4-4-4-4',
        purpose: 'Regular la ansiedad previa a entrevistas y comunicar valor profesional con seguridad.',
        steps: [
          'Practicar 2 ciclos de respiración cuadrada (4s inhalar, 4s sostener, 4s exhalar, 4s pausa).',
          'Presentar el perfil profesional en 30 segundos destacando logros concretos.',
        ],
      },
    ],
  },
  {
    id: 'sesion-14',
    number: 14,
    moduleId: 5,
    title: 'Sensibilidad e Inclusión: Discapacidad Visual y Cultura Sorda',
    subtitle: 'Guía explicativa de accesibilidad, LENSEGUA y trato digno',
    spiritFocus: 'Facilitación accesible, empatía activa y respeto sin barreras',
    summary:
      'Brinda pautas prácticas para construir espacios comunitarios y formativos accesibles. Aborda la discapacidad visual —prevención, anatomía del bastón blanco, técnicas de desplazamiento y sistema Braille— junto con la Cultura Sorda, el valor lingüístico de LENSEGUA, la terminología inclusiva y los protocolos de atención.',
    quote:
      'La verdadera inclusión comienza cuando adaptamos nuestros espacios, palabras y formas de comunicar para que nadie quede fuera.',
    illustration: '/src/assets/images/modulo_microproyectos_impacto_1796183236458.jpg',
    illustrationCaption: 'Comunidades solidarias que diseñan participación accesible para todas las personas',
    infographic: '/assets/aistudio/Gu_a_de_Sensibilidad_e_Inclusi_n_4b16eba4.png',
    infographicTitle: 'Guía Explicativa de Sensibilidad e Inclusión: Discapacidad Visual y Cultura Sorda',
    concepts: [
      {
        title: 'Parte 1: Discapacidad Visual, Movilidad y Braille',
        description:
          'Salud visual preventiva, uso del bastón blanco, desplazamiento seguro y lectoescritura táctil:',
        items: [
          'Causas y Prevención: prevención ante retinopatía diabética, glaucoma, cataratas y condiciones congénitas.',
          'El Bastón Blanco: medida al esternón e integrado por empuñadura, caña plegable, cinta y puntera.',
          'Técnicas de Desplazamiento: manejo en arco abierto, arco cerrado, gradas y Técnica Guía Vidente.',
          'Sistema Braille: celda de 6 puntos en relieve con pautas positivas táctiles.',
        ],
      },
      {
        title: 'Parte 2: Cultura Sorda, LENSEGUA y Protocolos de Atención',
        description:
          'Identidad lingüística de la comunidad sorda y medidas prácticas de accesibilidad:',
        items: [
          'Lengua de Señas (LENSEGUA): posee gramática propia, estructura espacial y variaciones regionales.',
          'Conceptos Auditivos: distinción entre hipoacusia e implante coclear como estimulador eléctrico.',
          'Protocolos de Atención: intérprete visible en pantalla y llamadas de atención con toques o luces.',
        ],
      },
      {
        title: 'Terminología Inclusiva (Qué decir y qué evitar)',
        description:
          'Emplear términos respetuosos y erradicar diminutivos o expresiones paternalistas:',
        items: [
          'Correcto: "Persona sorda / Sordo" · A evitar: "Sordito / Sordomudo".',
          'Correcto: "Lengua de Señas (LENSEGUA)" · A evitar: "Lenguaje de señas / de mudos".',
          'Correcto: "Persona con discapacidad auditiva" · A evitar: "Enfermito / Especial".',
        ],
      },
    ],
    dynamics: [
      {
        name: 'Práctica de Guía Vidente y Revisión de Accesibilidad',
        purpose:
          'Experimentar el acompañamiento respetuoso y validar que cada actividad grupal integre lenguaje y atención inclusiva.',
        steps: [
          'Practicar en parejas la Técnica Guía Vidente ofreciendo el brazo con naturalidad para orientar giros y gradas.',
          'Auditar un taller comunitario asegurando terminología respetuosa, visibilidad del intérprete de LENSEGUA y señales luminosas o táctiles.',
        ],
      },
    ],
  },
];

export const SIX_HATS: ThinkingHat[] = [
  {
    id: 'blanco',
    name: 'Sombrero Blanco',
    colorHex: '#F8FAFC',
    textHex: '#0F172A',
    borderHex: '#CBD5E1',
    focus: 'Hechos, cifras y neutralidad',
    attitude: 'Objetivo y verificable: separa los datos comprobados de las opiniones.',
    guidingQuestions: [
      '¿Qué datos reales tenemos sobre este problema comunitario?',
      '¿Qué información nos hace falta verificar antes de decidir?',
    ],
    examplePhrase: 'En nuestra colonia hay 45 mujeres interesadas en formación técnica y aún no contamos con un espacio techado.',
  },
  {
    id: 'rojo',
    name: 'Sombrero Rojo',
    colorHex: '#DC2626',
    textHex: '#FFFFFF',
    borderHex: '#B91C1C',
    focus: 'Emociones, intuición y corazonadas',
    attitude: 'Legitima lo que el equipo siente sin tener que justificarlo racionalmente.',
    guidingQuestions: [
      '¿Qué emoción despierta esta propuesta en la comunidad?',
      '¿Qué nos dice la intuición sobre la recepción de este proyecto?',
    ],
    examplePhrase: 'Siento mucho entusiasmo con la feria artesanal, aunque me inquieta que el horario nocturno genere temor al regreso.',
  },
  {
    id: 'negro',
    name: 'Sombrero Negro',
    colorHex: '#1E293B',
    textHex: '#FFFFFF',
    borderHex: '#0F172A',
    focus: 'Cautela, riesgos y obstáculos',
    attitude: 'Pensamiento crítico protector: anticipa fallos antes de invertir recursos.',
    guidingQuestions: [
      '¿Qué podría salir mal si ejecutamos esto sin respaldo legal o técnico?',
      '¿Dónde están los cuellos de botella de presupuesto o tiempo?',
    ],
    examplePhrase: 'Si no aseguramos permisos municipales con 3 semanas de antelación, podríamos perder la fecha de la plaza.',
  },
  {
    id: 'amarillo',
    name: 'Sombrero Amarillo',
    colorHex: '#EAB308',
    textHex: '#1C1917',
    borderHex: '#CA8A04',
    focus: 'Optimismo constructivo y valor',
    attitude: 'Busca beneficios viables, fortalezas ocultas y oportunidades de crecimiento.',
    guidingQuestions: [
      '¿Cuál es el mayor beneficio que esta idea traerá en 6 meses?',
      '¿Qué aliados ganaríamos si damos este primer paso?',
    ],
    examplePhrase: 'Si articulamos el taller con Casa de la Mujer, reducimos costos de local y certificamos a las participantes.',
  },
  {
    id: 'verde',
    name: 'Sombrero Verde',
    colorHex: '#059669',
    textHex: '#FFFFFF',
    borderHex: '#047857',
    focus: 'Creatividad y alternativas nuevas',
    attitude: 'Rompe lo obvio mediante provocaciones, combinaciones inesperadas e ideas frescas.',
    guidingQuestions: [
      '¿De qué otra manera completamente distinta podríamos resolver esto?',
      '¿Cómo combinaríamos tradición textil con venta digital?',
    ],
    examplePhrase: '¿Y si creamos un catálogo interactivo con códigos QR en cada puesto que cuente la historia de la tejedora?',
  },
  {
    id: 'azul',
    name: 'Sombrero Azul',
    colorHex: '#1D4ED8',
    textHex: '#FFFFFF',
    borderHex: '#1E40AF',
    focus: 'Control del proceso y síntesis',
    attitude: 'Modera la sesión, ordena los turnos de pensamiento y cierra con acuerdos accionables.',
    guidingQuestions: [
      '¿Qué sombrero necesitamos usar ahora para destrabar la conversación?',
      '¿Cuál es la decisión concreta y quién asume el próximo paso?',
    ],
    examplePhrase: 'Ya revisamos datos y riesgos; pasemos 5 minutos con Sombrero Verde para resolver el transporte.',
  },
];

export const SCAMPER_CHALLENGES = [
  { id: 'taller', label: 'Taller comunitario de oficios' },
  { id: 'feria', label: 'Feria barrial de emprendedoras' },
  { id: 'espacio', label: 'Recuperación de parque vecinal' },
];

export const SCAMPER_STEPS: ScamperStep[] = [
  {
    letter: 'S',
    verb: 'Sustituir',
    question: '¿Qué material, lugar, horario o rol tradicional puedes cambiar por algo más accesible?',
    examples: {
      taller: 'Sustituye charlas magistrales de 2 horas por microcápsulas prácticas de 20 minutos entre vecinas.',
      feria: 'Sustituye toldos costosos individuales por módulos compartidos elaborados con bambú y manta.',
      espacio: 'Sustituye iluminación aislada por luminarias solares mantenidas por brigadas vecinales.',
    },
  },
  {
    letter: 'C',
    verb: 'Combinar',
    question: '¿Qué dos servicios, saberes o aliados inesperados puedes unir en una sola experiencia?',
    examples: {
      taller: 'Combina capacitación en costura con clases breves de costos en Excel y fotografía móvil.',
      feria: 'Combina venta de gastronomía local con rincón de lectura infantil y música acústica.',
      espacio: 'Combina el parque recuperado con un huerto urbano comunitario y centro de acopio reciclable.',
    },
  },
  {
    letter: 'A',
    verb: 'Adaptar',
    question: '¿Qué idea que funciona en otro contexto o ciudad puedes traer a la realidad de tu zona?',
    examples: {
      taller: 'Adapta el formato de "círculos de cuidado infantil rotativo" para que las madres asistan sin barreras.',
      feria: 'Adapta catálogos digitales tipo mercado móvil para recibir pedidos por WhatsApp antes del evento.',
      espacio: 'Adapta señalética ilustrada con íconos universales para orientar a adultos mayores y niñez.',
    },
  },
  {
    letter: 'M',
    verb: 'Modificar / Magnificar',
    question: '¿Qué puedes ampliar, hacer más visible, más rápido o más memorable?',
    examples: {
      taller: 'Magnifica el cierre con una pasarela o muestra abierta donde las familias celebren los logros.',
      feria: 'Modifica la señalización de entrada con un arco colorido que guíe el recorrido completo.',
      espacio: 'Amplía la participación invitando a escuelas cercanas a pintar murales identitarios.',
    },
  },
  {
    letter: 'P',
    verb: 'Poner en otro uso',
    question: '¿Cómo reutilizar recursos subutilizados de la comunidad para un propósito nuevo?',
    examples: {
      taller: 'Usa salones parroquiales o canchas en horarios de mañana entre semana para mentorías.',
      feria: 'Reutiliza empaques de vidrio o cartón limpio como materia prima para talleres demostrativos.',
      espacio: 'Convierte un muro olvidado en pizarra comunitaria para anuncios de empleo y cultura.',
    },
  },
  {
    letter: 'E',
    verb: 'Eliminar',
    question: '¿Qué paso burocrático, costo o fricción puedes quitar sin perder calidad?',
    examples: {
      taller: 'Elimina formularios largos en papel y reemplázalos por registro guiado por voz o enlace breve.',
      feria: 'Elimina plásticos de un solo uso promoviendo recipientes retornables entre locatarias.',
      espacio: 'Elimina barreras físicas y gradas innecesarias para garantizar acceso universal.',
    },
  },
  {
    letter: 'R',
    verb: 'Reordenar / Invertir',
    question: '¿Qué pasa si inviertes el orden tradicional o el protagonismo de quienes participan?',
    examples: {
      taller: 'Invierte la dinámica: empieza creando un prototipo en 15 minutos y luego explica la teoría.',
      feria: 'Reordena el evento para que primero ocurra una rueda de alianzas entre emprendedoras.',
      espacio: 'Deja que niñas, niños y jóvenes dibujen primero el mapa ideal del parque antes del diseño adulto.',
    },
  },
];

export const CREATIVITY_TOOLS: CreativityTool[] = [
  {
    id: 'brainstorming',
    number: '01',
    name: 'Brainstorming y Brainwriting',
    authorOrOrigin: 'Alex Osborn / Variante estructurada',
    phase: 'Divergente',
    summary: 'Lluvia de ideas libre sin críticas tempranas; el Brainwriting permite escribir primero en silencio para dar voz a personas introvertidas.',
    howToApply: 'Define un reto en forma de pregunta "¿Cómo podríamos...?" y fija un mínimo de 20 ideas en 8 minutos.',
  },
  {
    id: '4x4x4',
    number: '02',
    name: 'Técnica 4x4x4',
    authorOrOrigin: 'Dinámica de convergencia progresiva',
    phase: 'Mixto',
    summary: 'Combina ideación individual con consenso grupal acelerado hasta seleccionar las propuestas más sólidas.',
    howToApply: 'Cada persona escribe 4 ideas; en parejas eligen 4; luego en cuartetos negocian y priorizan las 4 finales.',
  },
  {
    id: 'mapas-mentales',
    number: '03',
    name: 'Mapas Mentales (IOB)',
    authorOrOrigin: 'Tony Buzan',
    phase: 'Divergente',
    summary: 'Representación radial con una Idea Ordenadora Básica (IOB) al centro, ramas jerárquicas, colores e imágenes clave.',
    howToApply: 'Coloca el tema central, traza 4–6 ramas principales con una sola palabra clave por línea e integra íconos visuales.',
  },
  {
    id: 'scamper',
    number: '04',
    name: 'Método SCAMPER',
    authorOrOrigin: 'Bob Eberle',
    phase: 'Divergente',
    summary: 'Lista de verificación de 7 verbos de transformación (Sustituir, Combinar, Adaptar, Modificar, Poner en otro uso, Eliminar, Reordenar).',
    howToApply: 'Toma un servicio o producto existente y somételo secuencialmente a cada pregunta para detectar mejoras rápidas.',
  },
  {
    id: 'morfologico',
    number: '05',
    name: 'Análisis Morfológico',
    authorOrOrigin: 'Fritz Zwicky',
    phase: 'Mixto',
    summary: 'Matriz combinatoria que descompone un reto en atributos independientes y cruza opciones para hallar soluciones inéditas.',
    howToApply: 'Lista 3 o 4 variables (ej. público, canal, formato, alianza) con 3 opciones cada una y combina rutas al azar.',
  },
  {
    id: 'fraccionar',
    number: '06',
    name: 'Fraccionar el Problema',
    authorOrOrigin: 'Pensamiento analítico creativo',
    phase: 'Convergente',
    summary: 'Divide un reto abrumador en subproblemas manejables para desbloquear soluciones parciales inmediatas.',
    howToApply: 'Separa el desafío en piezas pequeñas (logística, financiamiento, convocatoria) y asigna un responsable por pieza.',
  },
  {
    id: 'provocacion-po',
    number: '07',
    name: 'Provocación ("Po")',
    authorOrOrigin: 'Edward de Bono',
    phase: 'Divergente',
    summary: 'Introduce una afirmación deliberadamente absurda o ilógica ("Po: los talleres no tienen horario") para salir de carriles mentales habituales.',
    howToApply: 'Formula una idea extrema con "Po" y extrae al menos dos principios prácticos que sí sean aplicables.',
  },
  {
    id: 'relaciones-forzadas',
    number: '08',
    name: 'Relaciones Forzadas',
    authorOrOrigin: 'Charles Whiting',
    phase: 'Divergente',
    summary: 'Conecta el problema real con un objeto o concepto completamente ajeno para generar metáforas e innovaciones frescas.',
    howToApply: 'Elige una palabra al azar (ej. "telar" o "colmena"), lista 5 características y tradúcelas en ideas para tu proyecto.',
  },
  {
    id: 'seis-sombreros',
    number: '09',
    name: 'Seis Sombreros para Pensar',
    authorOrOrigin: 'Edward de Bono',
    phase: 'Convergente',
    summary: 'Ordena la conversación grupal haciendo que todo el equipo adopte el mismo enfoque mental al mismo tiempo.',
    howToApply: 'Asigna tiempos breves por color (Blanco datos, Rojo emoción, Negro riesgos, Amarillo valor, Verde ideas, Azul cierre).',
  },
  {
    id: 'mitodologia',
    number: '10',
    name: 'Mitodología Creativa',
    authorOrOrigin: 'Paulo Benetti',
    phase: 'Mixto',
    summary: 'Usa arquetipos mitológicos (El Oráculo, Las Sirenas, Minerva, Circe y Hércules) para diagnosticar dilemas, tentaciones y estrategias de equipo.',
    howToApply: 'Pregúntate qué diría Minerva (sabiduría estratégica) o qué "Sirena" distrae al equipo de su propósito principal.',
  },
];

export const MUNICIPAL_MANAGEMENTS: MunicipalManagement[] = [
  {
    id: 'desarrollo-social',
    name: 'Gerencia de Desarrollo Social',
    leader: 'Lic. Andrés Cifuentes (Acuerdo COM-036-2023)',
    mandate: 'Impulsa el bienestar humano, la autonomía económica femenina, la formación técnica, la cultura y la convivencia pacífica.',
    highlights: [
      '4 Casas de la Mujer y Dirección Municipal de la Mujer (DMM).',
      'Bus del Empleo y más de 70 cursos técnicos certificados.',
      'Escuelas Taller, Munitec, Cultura y Comercio Popular.',
    ],
    dependencies: [
      'Dirección Municipal de la Mujer (DMM)',
      'Centro Municipal de Emprendimiento (CME)',
      'Munitec y Escuelas Taller',
      'Dirección de Cultura y Educación Artística',
      'Convivencia Social y Asuntos Sociales',
    ],
    citizenChannel: 'Acercamiento directo en Casas de la Mujer, Centros Munitec o Alcaldías Auxiliares de zona.',
    pdfUrl: '/assets/aistudio/1._Gerencia_de_Desarrollo_Social__Lic._Andres_Cifuenes_1ed3bf96.pdf',
  },
  {
    id: 'operaciones-obras',
    name: 'Gerencia de Operaciones y Obras',
    leader: 'Ing. Maynor Rafael López Contreras',
    mandate: 'Opera bajo el modelo "Coordina, Ejecuta, Responde" para atender infraestructura barrial, bacheo, drenajes y obras comunitarias.',
    highlights: [
      'Integra 13 unidades operativas especializadas en respuesta urbana.',
      'Ruta clara de 5 pasos desde la necesidad vecinal hasta la ejecución municipal.',
      'Checklist de 6 preguntas clave para presentar solicitudes comunitarias sin retrasos.',
    ],
    dependencies: [
      'Dirección de Obras y Mantenimiento Vial',
      'Unidades de Respuesta Rápida e Infraestructura',
      'Coordinación con Alcaldías Auxiliares',
    ],
    citizenChannel: 'Tel. 2285-8821, Alcaldías Auxiliares o redes oficiales @Obras_MuniGuate.',
    pdfUrl: '/assets/aistudio/2._Gerencia_de_Operaciones_y_Obras_2026_bb00a977.pdf',
  },
  {
    id: 'administrativa-gma',
    name: 'Gerencia Municipal Administrativa (GMA)',
    leader: 'Arq. Douglas Guerrero',
    mandate: 'Gestiona recursos internos, talento humano y coordinación por resultados (metodología MCI / 4DX) orientada a valor público.',
    highlights: [
      '11 dependencias y 1,046 personas colaboradoras (39% mujeres / 61% hombres).',
      'Articula el embudo participativo: COCODE → COMUDE → CODEDE.',
      'Emplea la Ficha de Articulación y matriz interinstitucional para priorizar demanda.',
    ],
    dependencies: [
      '11 dependencias administrativas y logísticas',
      'Unidad de Gestión por Resultados y Cadena de Valor Público',
      'Coordinación de Consejos Comunitarios (COCODE/COMUDE)',
    ],
    citizenChannel: 'Canalización mediante COCODE de zona hacia COMUDE y Ficha de Articulación institucional.',
    pdfUrl: '/assets/aistudio/3._Gerencia_Administrativa__Arq_Douglas_Guerrero_26e394ec.pdf',
  },
  {
    id: 'planificacion',
    name: 'Gerencia de Planificación',
    leader: 'Visión 250 Años Ciudad de Guatemala',
    mandate: 'Diseña el crecimiento ordenado de una ciudad de 228 km² que atiende a 3.5 millones de personas y concentra el 50% del PIB y 77% de la SAT.',
    highlights: [
      '5 Pilares: Desconcentrar (Distritos de Oportunidad) y Fortalecer (36 Vecindarios Prósperos).',
      'Integrar el Gran Distrito Verde (+26,000 árboles) e Impulsar Gobernanza de Datos (Certificación WWC Plata).',
      'Conectar mediante movilidad multimodal: Transmetro, TuBus, AeroMetro, Metro y Ciclovías.',
    ],
    dependencies: [
      'Dirección de Medio Ambiente y DIGM',
      'Movilidad Urbana y Planificación Urbana (DPU)',
      'Centro Histórico (DCH) y Urbanística',
    ],
    citizenChannel: 'Mesas técnicas de Vecindarios Prósperos y Dirección de Planificación Urbana.',
    pdfUrl: '/assets/aistudio/4._Gerencia_de_Planificacio_n_2026_fd1ab2df.pdf',
  },
  {
    id: 'ejecutiva',
    name: 'Gerencia Ejecutiva',
    leader: 'Sr. Ricardo de la Torre',
    mandate: 'Articula asuntos públicos, cooperación internacional, atracción de inversión, atención directa al vecino y respuesta ante emergencias.',
    highlights: [
      'Gestión de cooperación nacional e internacional para proyectos de ciudad.',
      'Vínculo directo con el sector productivo para competitividad y empleo.',
      'Respaldo operativo del Cuerpo de Bomberos Municipales (CBM, 13 estaciones + 1 central).',
    ],
    dependencies: [
      'Dirección de Asuntos Públicos (DAP)',
      'Cooperación y Relaciones Internacionales',
      'Apoyo a Inversión, Competitividad y Atención al Vecino',
      'Cuerpo de Bomberos Municipales (CBM)',
    ],
    citizenChannel: 'Ventanillas de Atención al Vecino y Dirección de Cooperación Internacional.',
    pdfUrl: '/assets/aistudio/5._GERENCIA_EJECUTIVA_a3242f84.pdf',
  },
];

export const MICROPROJECT_CYCLE = [
  {
    step: '01',
    title: 'Clasificación e Identificación',
    detail: 'Prioriza una problemática sentida por la comunidad evaluando urgencia, población beneficiaria y recursos locales.',
  },
  {
    step: '02',
    title: 'Diseño de Perfil y Metas SMART',
    detail: 'Redacta objetivos Específicos, Medibles, Alcanzables, Relevantes y con Tiempo definido junto a un presupuesto básico.',
  },
  {
    step: '03',
    title: 'Organización y Ejecución',
    detail: 'Asigna roles según talentos (Rojo, Azul, Amarillo), calendariza actividades y gestiona alianzas institucionales.',
  },
  {
    step: '04',
    title: 'Informe Final y Evaluación',
    detail: 'Documenta evidencias, asistencia e indicadores de logro para rendir cuentas con transparencia ante la comunidad y aliados.',
  },
  {
    step: '05',
    title: 'Sostenibilidad y Agentes de Cambio',
    detail: 'Instala capacidades locales para que el proyecto continúe vivo y forme nuevas lideresas comunitarias.',
  },
];

export const INSTITUTIONS: InstitutionItem[] = [
  {
    name: 'Ministerio de Ambiente y Recursos Naturales',
    acronym: 'MARN',
    category: 'Medio ambiente',
    focus: 'Educación ambiental, reforestación comunitaria y gestión de cuencas.',
    contact: 'marn.gob.gt · 7 Av. 03-67 Zona 13',
  },
  {
    name: 'Consejo Nacional de Áreas Protegidas',
    acronym: 'CONAP',
    category: 'Medio ambiente',
    focus: 'Conservación de biodiversidad y gestión participativa de áreas verdes.',
    contact: 'conap.gob.gt · 5 Av. 6-06 Zona 1',
  },
  {
    name: 'Instituto Nacional de Bosques / MAGA / FUNDAECO',
    acronym: 'INAB · FUNDAECO',
    category: 'Medio ambiente',
    focus: 'Viveros comunitarios, huertos urbanos, agroecología y ecodesarrollo.',
    contact: 'inab.gob.gt · fundaecoguate.org',
  },
  {
    name: 'Defensores de la Naturaleza / CALMECAC / Sotz’il / PNUD',
    acronym: 'Alianza Ambiental',
    category: 'Medio ambiente',
    focus: 'Resiliencia climática local, saberes indígenas y apoyo técnico en sostenibilidad.',
    contact: 'defensores.org.gt · undp.org/es/guatemala',
  },
  {
    name: 'Secretaría Presidencial de la Mujer',
    acronym: 'SEPREM',
    category: 'Mujeres y autonomía',
    focus: 'Políticas públicas de equidad, liderazgo cívico y autonomía económica.',
    contact: 'seprem.gob.gt · 4 Calle 7-37 Zona 1',
  },
  {
    name: 'Defensoría de la Mujer Indígena / SOSEP',
    acronym: 'DEMI · SOSEP',
    category: 'Mujeres y autonomía',
    focus: 'Acompañamiento integral, derechos de mujeres indígenas y programas sociales.',
    contact: 'demi.gob.gt · sosep.gob.gt',
  },
  {
    name: 'Grupo Guatemalteco de Mujeres / CICAM / Sobrevivientes',
    acronym: 'GGM · CICAM',
    category: 'Mujeres y autonomía',
    focus: 'Prevención de violencias, atención psicosocial, asesoría legal y refugios.',
    contact: 'ggm.org.gt · cicam.org.gt · sobrevivientes.org',
  },
  {
    name: 'FES / MTM / UNAMG',
    acronym: 'FES · UNAMG',
    category: 'Mujeres y autonomía',
    focus: 'Formación política ciudadana, derechos laborales y memoria histórica de mujeres.',
    contact: 'guatemala.fes.de · unamg.org',
  },
  {
    name: 'FUNDAP y Fundación Castillo Córdova',
    acronym: 'FUNDAP · FCC',
    category: 'Desarrollo social',
    focus: 'Microfinanzas, salud comunitaria, nutrición y fortalecimiento educativo.',
    contact: 'fundap.com · fundacioncastillocordova.org',
  },
  {
    name: 'Ayuda en Acción / World Vision / ChildFund / Plan / Save the Children',
    acronym: 'Red Niñez y Comunidad',
    category: 'Desarrollo social',
    focus: 'Protección integral comunitaria, liderazgo juvenil y proyectos escolares.',
    contact: 'ayudaenaccion.org · worldvision.org.gt · plan-international.org',
  },
  {
    name: 'EDUCO / PRODESSA / CEIPA',
    acronym: 'EDUCO · PRODESSA',
    category: 'Desarrollo social',
    focus: 'Educación popular, metodologías participativas y desarrollo comunitario.',
    contact: 'educo.org · prodessa.edu.gt',
  },
  {
    name: 'Ministerio de Cultura y Deportes / ADESCA',
    acronym: 'MCD · ADESCA',
    category: 'Cultura',
    focus: 'Fondos concursables para artes comunitarias, patrimonio y casas culturales.',
    contact: 'mcd.gob.gt · adesca.org.gt',
  },
  {
    name: 'Fundación Paiz / PACUNAM / Sotz’il / Oxlajuj N’oj',
    acronym: 'Paiz · PACUNAM',
    category: 'Cultura',
    focus: 'Arte contemporáneo, educación estética, cosmovisión y gestión cultural.',
    contact: 'fundacionpaiz.org.gt · pacunam.org',
  },
  {
    name: 'Dirección Municipal de la Mujer & Génesis Empresarial',
    acronym: 'DMM · Génesis',
    category: 'Emprendimiento y voluntariado',
    focus: 'Capacitación técnica municipal, capital semilla, microcrédito y mentoría.',
    contact: 'muniguate.com · genesisempresarial.org',
  },
  {
    name: 'CONJUVE / REDINJOL / Mujeres Líderes por Fraijanes',
    acronym: 'CONJUVE · REDINJOL',
    category: 'Emprendimiento y voluntariado',
    focus: 'Redes juveniles, voluntariado cívico y articulación de lideresas locales.',
    contact: 'conjuve.gob.gt',
  },
];

export const EMPLOYABILITY_PILLARS = [
  {
    title: 'Saber',
    detail: 'Conocimientos técnicos, metodologías de facilitación y formación certificada.',
  },
  {
    title: 'Saber Ser',
    detail: 'Ética, inteligencia emocional, asertividad y actitud colaborativa.',
  },
  {
    title: 'Saber Hacer',
    detail: 'Experiencias prácticas, diseño de microproyectos y logros medibles.',
  },
  {
    title: 'Querer',
    detail: 'Iniciativa, propósito profesional y constancia en la búsqueda activa.',
  },
];

export const ATS_RULES = [
  'Nombra el archivo profesionalmente: Nombre_Apellido_Puesto.pdf (evita "CV_final_v3.pdf").',
  'Usa jerarquía de texto limpia de una columna sin gráficos ni tablas complejas que bloqueen lectores ATS.',
  'Incorpora palabras clave exactas de la vacante dentro de tus logros y competencias.',
  'Respalda tu CV con Carta de Presentación breve (77% de reclutadores valoran el contexto personal y 72% destacan la claridad de propósito) y un Pitch de 30 segundos.',
];

export const INTERVIEW_QUESTIONS = [
  {
    q: 'Cuéntame sobre ti',
    tip: 'Responde con tu Pitch de 30s: formación clave, experiencia práctica en facilitación/gestión y qué valor aportas hoy al puesto.',
  },
  {
    q: '¿Cómo manejaste un conflicto o reto en equipo?',
    tip: 'Aplica método STAR (Situación, Tarea, Acción asertiva y Resultado) destacando escucha activa y acuerdos claros.',
  },
  {
    q: '¿Cuál es tu mayor fortaleza y área de mejora?',
    tip: 'Respalda tu fortaleza con un logro concreto y muestra cómo gestionas activamente tu área de mejora con aprendizaje continuo.',
  },
];

export const SEMAFORO_ZONES: SemaforoZone[] = [
  {
    id: 'verde',
    label: 'Zona Verde',
    statusTag: 'VÍNCULO SALUDABLE · CONSTRUCCIÓN SEGURA',
    subtitle: 'Relaciones basadas en libertad, cuidado mutuo y dignidad',
    colorHex: '#059669',
    bgTintHex: '#ECFDF5',
    pillars: [
      { title: 'Comunicación', detail: 'Diálogo abierto y asertivo donde ambas partes expresan ideas sin miedo.' },
      { title: 'Respeto', detail: 'Aceptación genuina de límites personales, tiempos y decisiones propias.' },
      { title: 'Identidad', detail: 'Cada persona conserva sus proyectos, amistades, metas y voz propia.' },
      { title: 'Confianza', detail: 'Acuerdos claros que brindan tranquilidad emocional y seguridad mutua.' },
    ],
    warningSignals: [
      'No exige renunciar a redes familiares ni metas educativas o laborales.',
      'Las diferencias se resuelven mediante escucha y acuerdos sin descalificaciones.',
    ],
    actionStep: 'Fortalece estos hábitos de comunicación asertiva y compártelos como referente en tu comunidad.',
  },
  {
    id: 'amarilla',
    label: 'Zona Amarilla',
    statusTag: 'PRECAUCIÓN · SEÑALES TEMPRANAS DE ALERTA',
    subtitle: 'Conductas sutiles que erosionan la autoestima y requieren límites inmediatos',
    colorHex: '#D97706',
    bgTintHex: '#FFFBEB',
    pillars: [
      { title: 'Desconexión', detail: 'Indiferencia emocional, silencios punitivos o falta de escucha cuando expresas necesidades.' },
      { title: 'Desconsideración', detail: 'Bromas hirientes, minimización de tus logros o invalidación de lo que sientes.' },
      { title: 'Desdibujamiento', detail: 'Dejar poco a poco actividades propias o ceder decisiones por evitar enojo ajeno.' },
      { title: 'Sospechas', detail: 'Celos disfrazados de "cuidado", revisión del teléfono o cuestionamientos constantes.' },
    ],
    warningSignals: [
      'Sentir que debes "caminar de puntillas" para evitar tensiones.',
      'Justificar faltas de respeto diciendo "solo fue un mal día".',
    ],
    actionStep: 'Nombra lo que incomoda con asertividad, establece límites firmes y conversa con tu red de apoyo confiable.',
  },
  {
    id: 'roja',
    label: 'Zona Roja',
    statusTag: 'ALERTA ALTA · PELIGRO Y ACCIÓN INMEDIATA',
    subtitle: 'Violencia explícita o control coercitivo que vulnera tu integridad y derechos',
    colorHex: '#DC2626',
    bgTintHex: '#FEF2F2',
    pillars: [
      { title: 'Agresión', detail: 'Daño físico, verbal, gritos, humillaciones públicas o intimidación con objetos.' },
      { title: 'Abuso', detail: 'Violencia psicológica, patrimonial, económica o sexual bajo presión.' },
      { title: 'Aislamiento', detail: 'Prohibición o boicot activo para alejarte de familia, amistades o espacios formativos.' },
      { title: 'Control', detail: 'Vigilancia de ingresos, vestimenta, horarios, desplazamientos y amenazas.' },
    ],
    warningSignals: [
      'Pérdida de autonomía financiera o temor constante por tu integridad física o la de tus hijos.',
      'Ciclos repetidos de explosión violenta seguidos de promesas de cambio.',
    ],
    actionStep: 'No estás sola: activa de inmediato redes institucionales de apoyo (DEMI, GGM, Ministerio Público, Policía Nacional 110 / 1572).',
  },
];

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  imageUrl: string;
  role?: string;
}

export interface CustomPageStat {
  id: string;
  value: string;
  label: string;
}

export interface CustomPageBlock {
  id: string;
  type: 'text' | 'media' | 'list';
  title: string;
  body: string;
  items?: string[];
  stats?: CustomPageStat[];
  mediaType?: 'image' | 'video' | 'audio' | 'pdf';
  mediaUrl?: string;
  mediaCaption?: string;
}

export interface CustomPage {
  id: string;
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  coverImageUrl?: string;
  blocks: CustomPageBlock[];
}

export interface ThemeConfig {
  headingFont: string;
  bodyFont: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
}

export const HEADING_FONT_OPTIONS = [
  {
    id: 'bricolage',
    label: 'Bricolage Grotesque (Editorial Creativo)',
    cssValue: '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'fraunces',
    label: 'Fraunces (Humanista Clásico)',
    cssValue: '"Fraunces", ui-serif, Georgia, serif',
  },
  {
    id: 'outfit',
    label: 'Outfit (Geométrico Moderno)',
    cssValue: '"Outfit", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'manrope',
    label: 'Manrope (Corporativo Limpio)',
    cssValue: '"Manrope", ui-sans-serif, system-ui, sans-serif',
  },
];

export const BODY_FONT_OPTIONS = [
  {
    id: 'jakarta',
    label: 'Plus Jakarta Sans (Predeterminada)',
    cssValue: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'dmsans',
    label: 'DM Sans (Lectura Ágil)',
    cssValue: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'publicsans',
    label: 'Public Sans (Institucional)',
    cssValue: '"Public Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'manrope',
    label: 'Manrope (Versátil)',
    cssValue: '"Manrope", ui-sans-serif, system-ui, sans-serif',
  },
];

export const THEME_PRESETS: Array<{ id: string; name: string; theme: ThemeConfig }> = [
  {
    id: 'efci-clasico',
    name: 'EFCI Clásico (Verde Jade y Terracota)',
    theme: {
      headingFont: '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif',
      bodyFont: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      primaryColor: '#0E5A5A',
      accentColor: '#C84B31',
      backgroundColor: '#FAF7F2',
      textColor: '#1C1B19',
    },
  },
  {
    id: 'cacao-ambar',
    name: 'Editorial Cálido (Vino y Ámbar)',
    theme: {
      headingFont: '"Fraunces", ui-serif, Georgia, serif',
      bodyFont: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
      primaryColor: '#6B1D3A',
      accentColor: '#B45309',
      backgroundColor: '#FDFBF7',
      textColor: '#23191E',
    },
  },
  {
    id: 'bosque-jade',
    name: 'Bosque Guatemala (Esmeralda y Dorado)',
    theme: {
      headingFont: '"Outfit", ui-sans-serif, system-ui, sans-serif',
      bodyFont: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
      primaryColor: '#14532D',
      accentColor: '#CA8A04',
      backgroundColor: '#F6FAF7',
      textColor: '#132018',
    },
  },
  {
    id: 'civico-azul',
    name: 'Cívico Municipal (Azul Profundo y Coral)',
    theme: {
      headingFont: '"Manrope", ui-sans-serif, system-ui, sans-serif',
      bodyFont: '"Public Sans", ui-sans-serif, system-ui, sans-serif',
      primaryColor: '#1E3A8A',
      accentColor: '#E11D48',
      backgroundColor: '#F8FAFC',
      textColor: '#0F172A',
    },
  },
];

export interface SiteContentState {
  theme: ThemeConfig;
  brand: {
    name: string;
    logoUrl: string;
    ctaLabel: string;
  };
  partnerLogosTitle: string;
  partnerLogos: PartnerLogo[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageUrl: string;
    imageCaption: string;
    imageTag: string;
    metrics: HeroMetric[];
  };
  intro: {
    eyebrow: string;
    title: string;
    body: string;
  };
  acknowledgment: {
    eyebrow: string;
    title: string;
    message: string;
    primaryImageUrl: string;
    primaryImageCaption: string;
    secondaryImageUrl: string;
    secondaryImageCaption: string;
  };
  programMap: {
    eyebrow: string;
    title: string;
    description: string;
  };
  sessionsSection: {
    eyebrow: string;
    title: string;
    description: string;
  };
  modules: ModuleItem[];
  sessions: SessionItem[];
  footer: {
    title: string;
    subtitle: string;
    copyright: string;
  };
  customPages: CustomPage[];
}

export const DEFAULT_SITE_CONTENT: SiteContentState = {
  theme: THEME_PRESETS[0].theme,
  brand: {
    name: 'EFCI Guatemala',
    logoUrl: '',
    ctaLabel: 'Módulos y Sesiones',
  },
  partnerLogosTitle: 'Respaldo institucional y alianzas del programa',
  partnerLogos: [],
  hero: {
    eyebrow: 'Diplomado EFCI · Guatemala · Memoria Interactiva',
    title: 'Facilitadoras de la Creatividad e Innovación',
    description:
      'Recorrido interactivo por los aprendizajes, dinámicas de grupo, metodologías creativas y rutas de articulación municipal construidas para transformar comunidades desde el ser, la palabra asertiva y la acción colectiva.',
    primaryCtaLabel: 'Navegar las 14 Sesiones',
    secondaryCtaLabel: 'Caja de Herramientas',
    imageUrl: HERO_ILLUSTRATION,
    imageCaption: 'Espíritu del diplomado: escucha, diseño colaborativo e identidad local',
    imageTag: 'Módulos 01 — 05',
    metrics: [
      { id: 'm1', value: '05', label: 'Módulos formativos' },
      { id: 'm2', value: '14', label: 'Sesiones vivenciales' },
      { id: 'm3', value: '10', label: 'Herramientas creativas' },
      { id: 'm4', value: '05', label: 'Gerencias municipales' },
    ],
  },
  intro: {
    eyebrow: '¿Qué es este Diplomado?',
    title: 'Aprender creando, facilitar escuchando y transformar en comunidad',
    body: 'El Diplomado de Facilitadores de la Creatividad y de la Innovación es un espacio formativo cercano y vivencial pensado para despertar tu potencial creativo, fortalecer el liderazgo desde el ser y brindarte herramientas prácticas —desde comunicación asertiva hasta gestión municipal— para convertir buenas ideas en microproyectos reales al servicio de tu entorno.',
  },
  acknowledgment: {
    eyebrow: 'Agradecimiento Institucional y Alianzas',
    title: 'Gracias por impulsar la creatividad y el liderazgo comunitario',
    message:
      'Expresamos nuestro más sincero agradecimiento al respaldo institucional de la Municipalidad de Guatemala, sus Gerencias Municipales, la Dirección Municipal de la Mujer, el cuerpo docente facilitador y todas las organizaciones aliadas que sumaron tiempo, saberes y confianza para hacer realidad cada sesión de este diplomado.',
    primaryImageUrl: '/src/assets/images/agradecimiento_alianzas_efci_1796192270037.jpg',
    primaryImageCaption: 'Alianzas vivas entre ciudadanía, comunidad e instituciones',
    secondaryImageUrl: '/src/assets/images/regenerated_image_1796241009999.png',
    secondaryImageCaption: 'Colaboración compartida que hace florecer nuevos proyectos',
  },
  programMap: {
    eyebrow: 'Arquitectura Curricular',
    title: 'Cinco módulos conectados del ser interior al impacto comunitario',
    description:
      'Cada módulo articula identidad personal, técnicas creativas de facilitación, lectura crítica de Guatemala, gestión municipal y diseño de microproyectos.',
  },
  sessionsSection: {
    eyebrow: 'Explorador de Contenidos',
    title: 'Navega las 14 sesiones paso a paso',
    description:
      'Selecciona un módulo o busca un concepto clave para explorar sus dinámicas vivenciales, infografías oficiales e ilustraciones del espíritu creativo.',
  },
  modules: MODULES,
  sessions: SESSIONS,
  footer: {
    title: 'EFCI Guatemala — Diplomado de Facilitadoras de la Creatividad e Innovación',
    subtitle:
      'Memoria formativa interactiva · 5 Módulos · 14 Sesiones · Articulación Comunitaria y Municipal',
    copyright: 'copy rigth 2026 Claudina Rivera',
  },
  customPages: [],
};

