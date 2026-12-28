export type ExperienceCategory = 'Todas' | 'Robótica' | 'Domótica' | 'Servicios Tecnológicos';

export interface ResumeProfile {
  fullName: string;
  roleTitle: string;
  location: string;
  email: string;
  phone: string;
  linkedinLabel: string;
  linkedinUrl: string;
  summary: string;
  availability: string;
  yearsLabel: string;
  primaryInstitution: string;
  primaryPeriod: string;
  primaryDegree: string;
}

export interface ExperienceItem {
  id: string;
  category: Exclude<ExperienceCategory, 'Todas'>;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  tools: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  featured?: boolean;
  image?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ExperienceCategory, 'Todas'>;
  year: string;
  role: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  description: string;
  outcomes: string[];
  technologies: string[];
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const RESUME_ASSETS = {
  heroWorkbench: '/src/assets/images/hero_robotics_workbench_1798480332377.jpg',
  colegioAsuncionEscalada: '/assets/aistudio/Screenshot_2026-12-28-15-09-07-701_com.google.android.googlequicksearchbox-edit_b5bba072.jpg',
  projectAirQuality: '/src/assets/images/project_air_quality_arduino_1798481120312.jpg',
  projectDomotica: '/src/assets/images/project_domotica_interior_1798480334480.jpg',
  projectTechServices: '/src/assets/images/project_tech_services_1798480335360.jpg',
} as const;

export const DEFAULT_PROFILE: ResumeProfile = {
  fullName: 'Lucas Eduardo Rodríguez Gaona',
  roleTitle: 'Robótica, domótica y servicios tecnológicos',
  location: 'Asunción, Paraguay',
  email: 'contacto@lucasrodriguez.dev',
  phone: '+595 992 823 298',
  linkedinLabel: 'linkedin.com/in/lucas-rodriguez-gaona',
  linkedinUrl: 'https://www.linkedin.com',
  summary:
    'Perfil técnico formado en el Colegio Nacional E.M.D. Asunción Escalada, con interés y experiencia práctica en robótica básica, automatización residencial y servicios tecnológicos. Enfoque ordenado, responsable y orientado a soluciones sencillas y funcionales.',
  availability: 'Disponible para proyectos y colaboraciones',
  yearsLabel: 'Experiencia práctica aplicada',
  primaryInstitution: 'Colegio Nacional E.M.D. Asunción Escalada',
  primaryPeriod: '2025 – Presente',
  primaryDegree: 'Educación Media Diversificada · Orientación Técnica',
};

export const INITIAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-robotica-1',
    category: 'Robótica',
    role: 'Apoyo en proyectos de robótica',
    organization: 'Talleres y prácticas técnicas',
    location: 'Asunción, Paraguay',
    period: '2025 – Presente',
    summary:
      'Armado y programación de prototipos sencillos con microcontroladores y sensores para prácticas demostrativas.',
    achievements: [
      'Desarrollo de un analizador de calidad del aire con Arduino, sensor de gases MQ-135 y sensor DHT11.',
      'Pruebas de movimiento y detección de obstáculos con Arduino y ESP32.',
      'Colaboración en el montaje de circuitos, soldadura básica y organización de materiales.',
    ],
    tools: ['Arduino', 'MQ-135', 'DHT11', 'ESP32', 'C++ básico', 'Sensores'],
  },
  {
    id: 'exp-domotica-1',
    category: 'Domótica',
    role: 'Configuración e instalación de domótica',
    organization: 'Proyectos residenciales a escala pequeña',
    location: 'Asunción y Gran Asunción',
    period: '2025 – Presente',
    summary:
      'Acompañamiento en la integración de dispositivos conectados para iluminación, control básico y confort en el hogar.',
    achievements: [
      'Configuración de rutinas de iluminación, enchufes inteligentes y control desde el móvil.',
      'Ajustes iniciales de redes Wi-Fi y Zigbee junto con Home Assistant.',
      'Explicación práctica de uso cotidiano a los propietarios.',
    ],
    tools: ['Home Assistant', 'Zigbee', 'Wi-Fi', 'Relés inteligentes', 'Control de escenas'],
  },
  {
    id: 'exp-servicios-1',
    category: 'Servicios Tecnológicos',
    role: 'Soporte y servicios tecnológicos',
    organization: 'Atención técnica independiente',
    location: 'Asunción, Paraguay',
    period: '2025 – Presente',
    summary:
      'Mantenimiento preventivo y correctivo de computadoras, cambio de sistemas operativos y configuración básica de redes.',
    achievements: [
      'Limpieza interna, cambio de pasta térmica, revisión de componentes y armado de equipos.',
      'Formateo, cambio e instalación de sistemas operativos (Windows y Linux), controladores y programas.',
      'Copias de seguridad, migración de datos, optimización de rendimiento y mejora de cobertura Wi-Fi.',
    ],
    tools: ['Mantenimiento de PC', 'Cambio de sistemas', 'Windows y Linux', 'Pasta térmica', 'Respaldos', 'Redes LAN/Wi-Fi'],
  },
  {
    id: 'exp-robotica-2',
    category: 'Robótica',
    role: 'Participación en taller de electrónica',
    organization: 'Colegio Nacional E.M.D. Asunción Escalada',
    location: 'Asunción, Paraguay',
    period: '2025 – 2026',
    summary:
      'Colaboración en prácticas de aula, montaje de maquetas y demostraciones escolares de ciencia y tecnología.',
    achievements: [
      'Ensamblaje de un brazo robótico de demostración con control manual.',
      'Trabajo en equipo en pruebas de sensores y revisión de conexiones.',
    ],
    tools: ['Electrónica básica', 'Protoboard', 'Fuentes reguladas', 'Multímetro'],
  },
];

export const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: 'edu-asuncion-escalada',
    institution: 'Colegio Nacional E.M.D. Asunción Escalada',
    degree: 'Educación Media Diversificada · Bachillerato',
    period: '2025 – Presente',
    location: 'Asunción, Paraguay',
    description:
      'Formación integral en una de las instituciones públicas emblemáticas de la capital, destacando en las áreas de matemática aplicada, física, electricidad y proyectos prácticos de laboratorio tecnológico.',
    highlights: [
      'Participación destacada en ferias de ciencia y demostraciones de robótica escolar.',
      'Base sólida en lógica matemática, dibujo técnico y resolución metódica de problemas.',
      'Trabajo colaborativo en equipos multidisciplinarios para mantenimiento y mejora de talleres.',
    ],
    featured: true,
    image: RESUME_ASSETS.colegioAsuncionEscalada,
  },
  {
    id: 'edu-domotica',
    institution: 'Capacitación Técnica en Automatización e IoT',
    degree: 'Domótica Residencial, Protocolos Inalámbricos y Control Energético',
    period: '2026',
    location: 'Modalidad intensiva · Asunción',
    description:
      'Entrenamiento práctico en diseño de tableros de control, integración de sensores, protocolos Zigbee y MQTT, y configuración segura de servidores locales para automatización.',
    highlights: [
      'Integración de iluminación inteligente, persianas y monitoreo de consumo.',
      'Buenas prácticas de seguridad eléctrica y redes segmentadas para dispositivos IoT.',
    ],
  },
  {
    id: 'edu-servicios-ti',
    institution: 'Formación Continua en Infraestructura y Soporte TI',
    degree: 'Diagnóstico Electrónico, Redes Locales y Servicios Tecnológicos',
    period: '2025',
    location: 'Certificación técnica aplicada',
    description:
      'Profundización en mantenimiento de estaciones de trabajo, diagnóstico de placas, configuración de redes cableadas e inalámbricas y atención técnica orientada al usuario final.',
    highlights: [
      'Prácticas de medición con multímetro, soldadura SMD básica y estructuración de redes.',
      'Protocolos de respaldo, recuperación de datos y mantenimiento preventivo periódico.',
    ],
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-calidad-aire',
    title: 'Analizador de calidad del aire con Arduino',
    category: 'Robótica',
    year: '2026',
    role: 'Armado electrónico y programación en Arduino',
    image: RESUME_ASSETS.projectAirQuality,
    imageAlt: 'Prototipo de analizador de calidad del aire con placa Arduino, sensor de gases MQ-135, sensor de temperatura y humedad DHT11 y pantalla OLED',
    excerpt:
      'Monitor ambiental armado con placa Arduino, sensor de gases MQ-135 y sensor DHT11 de temperatura y humedad con lectura en pantalla.',
    description:
      'Prototipo orientado al monitoreo básico de calidad del aire interior utilizando un microcontrolador Arduino conectado al sensor MQ-135 para detección de gases y humo, y al sensor DHT11 para medir temperatura y humedad relativa. Los valores se procesan y muestran de forma clara en pantalla OLED para consulta inmediata.',
    outcomes: [
      'Lectura continua de calidad del aire (MQ-135) junto con temperatura y humedad (DHT11).',
      'Visualización clara de los datos en tiempo real mediante pantalla OLED.',
      'Montaje ordenado en placa base para facilitar pruebas, calibración y demostraciones.',
    ],
    technologies: ['Arduino', 'Sensor MQ-135', 'Sensor DHT11', 'Pantalla OLED', 'C++', 'Electrónica básica'],
    featured: true,
  },
  {
    id: 'proj-domotica-panel',
    title: 'Automatización residencial y control de escenas',
    category: 'Domótica',
    year: '2025',
    role: 'Configuración e integración en sitio',
    image: RESUME_ASSETS.projectDomotica,
    imageAlt: 'Interior residencial moderno con panel táctil de domótica integrado junto a cortinas motorizadas',
    excerpt:
      'Integración de iluminación inteligente, cortinas motorizadas y rutinas automáticas controladas desde un panel o el móvil.',
    description:
      'Configuración práctica de un entorno domótico pensado para integrarse con discreción en la vivienda. Permite manejar escenas básicas de iluminación, encendido programado y control de climatización desde un panel de pared o aplicación móvil.',
    outcomes: [
      'Control centralizado de luces y dispositivos principales en una sola interfaz.',
      'Programación de horarios automáticos para mayor comodidad diaria.',
      'Ajustes iniciales de red local y explicación sencilla de uso.',
    ],
    technologies: ['Home Assistant', 'Zigbee', 'Wi-Fi', 'Relés inteligentes', 'Iluminación regulable'],
  },
  {
    id: 'proj-estacion-servicios',
    title: 'Mantenimiento de computadoras y cambio de sistemas',
    category: 'Servicios Tecnológicos',
    year: '2025',
    role: 'Soporte técnico y puesta a punto',
    image: RESUME_ASSETS.projectTechServices,
    imageAlt: 'Banco de soporte técnico con portátil, cables Ethernet, multímetro digital y kit de destornilladores de precisión',
    excerpt:
      'Limpieza física, cambio de pasta térmica, formateo, instalación de sistemas operativos Windows/Linux y respaldo de archivos.',
    description:
      'Servicio integral orientado a recuperar el buen rendimiento de notebooks y computadoras de escritorio. Incluye revisión de hardware, limpieza interna y cambio de pasta térmica, instalación o cambio de sistema operativo, configuración de controladores, programas esenciales y migración segura de datos.',
    outcomes: [
      'Formateo y cambio de sistema operativo (Windows / Linux) con todos los controladores al día.',
      'Limpieza interna, cambio de pasta térmica y optimización para reducir lentitud y sobrecalentamiento.',
      'Respaldo previo de documentos, instalación de programas básicos y verificación de red.',
    ],
    technologies: ['Mantenimiento de PC', 'Cambio de sistemas', 'Windows y Linux', 'Pasta térmica', 'Respaldo de datos', 'Diagnóstico'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'skill-robotica',
    title: 'Robótica y Electrónica',
    items: [
      'Microcontroladores Arduino y ESP32',
      'Sensores de calidad del aire MQ-135 y DHT11',
      'Programación básica en C/C++ para Arduino',
      'Control de motores, relés y servomotores',
      'Armado de circuitos, protoboard y soldadura básica',
      'Revisión con multímetro digital',
    ],
  },
  {
    id: 'skill-domotica',
    title: 'Domótica y Automatización',
    items: [
      'Configuración local con Home Assistant',
      'Dispositivos Wi-Fi, Zigbee y escenas básicas',
      'Control de iluminación y enchufes inteligentes',
      'Automatización por horarios y sensores',
      'Configuración de acceso desde el móvil',
      'Acompañamiento de uso a propietarios',
    ],
  },
  {
    id: 'skill-servicios',
    title: 'Servicios Tecnológicos',
    items: [
      'Mantenimiento preventivo y correctivo de computadoras',
      'Cambio e instalación de sistemas operativos (Windows y Linux)',
      'Limpieza interna, cambio de pasta térmica y armado de PC',
      'Formateo, instalación de controladores y programas',
      'Respaldo, recuperación básica y migración de archivos',
      'Configuración de redes domésticas, Ethernet y Wi-Fi',
    ],
  },
];
