/* ==========================================================================
   PERFIL PROFESIONAL — fuente única del portfolio (portfolio.html).
   Jerarquía: 1 quién soy y qué hago · 2 qué aporto · 3 cómo enseño ·
   4 qué hago realmente (evidencias y proyectos) · 5 formación ·
   6 tecnologías.
   PRIVACIDAD: la trayectoria laboral detallada y el CV NO se publican (decisión de
   Sebastián, 2026-12-04). Se entregan a pedido por WhatsApp. No agregar acá
   cargos, instituciones ni fechas laborales: este repositorio es público.
   REGLA: solo información real (CV de W. S. Fernández y datos indicados por él).
   Las escuelas actuales aparecen UNA sola vez (Dónde enseño hoy).
   ========================================================================== */
window.WF = window.WF || {};
WF.perfil = {
  marca: "Sebastián Fernández",          // nombre profesional: marca visible del portfolio
  nombre: "Walter Sebastián Fernández",   // nombre formal: CV y datos administrativos
  titulo: "Profesor de Informática | NTICx | Tecnología Educativa",
  propuesta: "Experiencia profesional, formación tecnológica y docencia aplicadas a la educación.",
  bajada: "Doy clases de NTICx y Lenguajes Tecnológicos en escuelas secundarias de La Matanza. Integro programación, pensamiento lógico, robótica e IA en propuestas donde los estudiantes aprenden haciendo.",
  ubicacion: "Ramos Mejía, La Matanza · Buenos Aires",
  foto: "assets/img/walter.jpg",
  fotoAlt: "Retrato de Sebastián Fernández, sonriendo, con camisa celeste y suéter oscuro.",
  // CV y trayectoria completa: solo a pedido, por WhatsApp (data/sitio.js → redes.whatsapp).
  cvPedido: {
    titulo: "CV y trayectoria completa",
    texto: "Para más información (CV o trayectoria completa), escribime por WhatsApp y te la envío.",
    nota: "No publico mi CV: lo comparto a pedido, con mi autorización.",
    mensaje: "Hola Sebastián, vi tu portfolio docente y quería pedirte tu CV.",
  },

  // Una trayectoria diferente (bloque editorial, sin estadísticas)
  lema: "Gestión, técnica y aula: tres experiencias que normalmente no conviven en un mismo perfil docente.",
  rasgos: ["+25 años de experiencia profesional", "Formación tecnológica y programación", "Experiencia docente actual", "Gestión y coordinación educativa"],

  // Quién soy
  quienSoy: [
    "Soy profesor de Informática y Tecnología. Llegué al aula después de más de 25 años de trabajo en coordinación, capacitación y conducción de equipos, y de formarme como Analista Programador en Desarrollo de Aplicaciones.",
    "Esa combinación es mi forma de enseñar: conocimiento técnico real, experiencia con personas y una mirada pedagógica en formación constante. Completé el tramo pedagógico de nivel superior y hoy curso la Licenciatura en Educación en la Universidad FASTA.",
  ],
  escuelas: [
    { escuela: "EES N.º 38", lugar: "Villa Madero", materia: "NTICx", cursos: "4.º 1.ª y 4.º 2.ª" },
    { escuela: "ES N.º 178 «Padre Bachi»", lugar: "San Justo", materia: "NTICx", cursos: "4.º 1.ª" },
    { escuela: "EEST N.º 10", lugar: "Villa Madero", materia: "Lenguajes Tecnológicos", cursos: "2.º 4.ª" },
  ],

  // Qué puedo aportar (tres columnas editoriales)
  aportes: [
    { icono: "learn", t: "En el aula", d: "Programación, informática, pensamiento lógico, resolución de problemas, proyectos y tecnología con propósito." },
    { icono: "users", t: "Con otros docentes", d: "Colaboración, capacitación, herramientas digitales, adaptación tecnológica y acompañamiento." },
    { icono: "school", t: "Para la institución", d: "Experiencia, organización, gestión, articulación y una mirada integral de los procesos educativos." },
  ],

  // Docencia
  frase: "No busco que el estudiante solamente use tecnología. Busco que entienda cómo funciona, pueda crear con ella y desarrolle criterio para utilizarla.",
  // Cómo entiendo la enseñanza: la mirada (por qué)
  principios: [
    { t: "Aprendizaje significativo", d: "Lo que se aprende parte de problemas reales y cercanos a los estudiantes." },
    { t: "Tecnología con propósito", d: "Las herramientas se eligen por lo que permiten hacer, no por moda." },
    { t: "Pensamiento lógico", d: "Ordenar ideas y descomponer problemas antes de tocar la computadora." },
    { t: "Acompañamiento", d: "Respeto los distintos ritmos y acompaño trayectorias diversas." },
  ],
  // Cómo trabajo en el aula: la secuencia práctica (cómo)
  proceso: [
    { t: "Desafío", d: "Un problema concreto para resolver." },
    { t: "Exploración", d: "Probar e investigar. El error es información." },
    { t: "Comprensión", d: "Entender por qué funciona lo que encontramos." },
    { t: "Práctica", d: "Consignas graduales para afianzar." },
    { t: "Producción", d: "Aprender haciendo: un programa, un circuito, un proyecto." },
    { t: "Reflexión", d: "Revisar el proceso y compartir lo aprendido." },
  ],
  procesoNota: "Así se traduce esa mirada en una clase: una forma de organizar el aprendizaje, no una receta rígida.",
  ia: {
    t: "IA como tutor que hace preguntas, no como atajo.",
    d: "Uso la inteligencia artificial para aprender, investigar, comparar y revisar; nunca como sustituto del pensamiento del estudiante.",
    temas: ["IA responsable", "Alfabetización en IA", "Herramientas para docentes", "Pensamiento crítico", "Verificación de información", "Aprender, no copiar"],
    enlace: { t: "Ver la guía de IA para el aula", u: "ia.html" },
  },

  // Áreas
  areas: [
    { icono: "monitor", t: "Informática", d: "Competencias digitales, sistemas y herramientas informáticas." },
    { icono: "globe", t: "NTICx", d: "Tecnología, ciudadanía digital, pensamiento crítico y cultura digital." },
    { icono: "code", t: "Programación", d: "Python, JavaScript, C/C++, lógica y resolución de problemas." },
    { icono: "layers", t: "Tecnología educativa", d: "Plataformas, recursos digitales y herramientas para enseñar y aprender." },
    { icono: "cpu", t: "Robótica educativa", d: "Arduino · programación · electrónica aplicada · sensores · proyectos tecnológicos.", enlace: { t: "Ver proyecto con Arduino", u: "proyecto.html?id=semaforo-arduino" } },
    { icono: "spark", t: "Inteligencia artificial", d: "Uso educativo responsable, alfabetización en IA y verificación de información." },
    { icono: "shield", t: "Seguridad digital", d: "Ciberseguridad, buenas prácticas, privacidad y ciudadanía digital." },
  ],
  niveles: ["Secundaria", "Educación Técnico-Profesional", "Formación de adultos"],

  // Así se ve mi trabajo (material real publicado)
  evidencias: [
    { tipo: "Actividad de programación", t: "Calculadora en Python, paso a paso", imagen: "assets/img/evidencias/proyecto-codigo.jpg", d: "Un problema concreto que se resuelve con funciones, validación de datos y manejo de errores.", u: "proyecto.html?id=calculadora-python", destacada: true },
    { tipo: "Robótica educativa", t: "Semáforo con Arduino", imagen: "assets/img/evidencias/arduino.jpg", d: "Circuito, pines digitales y programación: la tecnología sale de la pantalla.", u: "proyecto.html?id=semaforo-arduino", destacada: true },
    { tipo: "Material didáctico", t: "Apunte de programación", imagen: "assets/img/evidencias/apunte.jpg", d: "Objetivos, explicación, ejemplos y actividad final.", u: "apuntes/introduccion-programacion.html" },
    { tipo: "Proyecto didáctico", t: "Verificador de contraseñas", imagen: "assets/img/evidencias/app-contrasenas.jpg", d: "Programación web aplicada a la seguridad digital.", u: "descargas/proyectos/contrasenas/index.html" },
    { tipo: "Recurso digital", t: "Ruta de aprendizaje", imagen: "assets/img/evidencias/ruta.jpg", d: "Niveles con progreso, para avanzar a ritmo propio.", u: "ruta.html?id=intro-programacion" },
    { tipo: "IA en el aula", t: "Constructor de prompts", imagen: "assets/img/evidencias/ia-prompts.jpg", d: "Formular buenas preguntas y verificar las respuestas.", u: "ia.html#prompts" },
  ],

  // Proyectos
  destacado: {
    tipo: "Proyecto destacado · Educativo y tecnológico",
    nombre: "Plataforma educativa abierta",
    que: "La diseñé y la desarrollé para que mis estudiantes —y cualquier persona— tengan apuntes, rutas de aprendizaje, ejercicios, proyectos y herramientas de IA en un solo lugar, a su ritmo.",
    imagen: "assets/img/evidencias/plataforma.jpg",
    alt: "Portada de la plataforma educativa con el lema Aprender tecnología haciendo.",
    demuestra: ["Desarrollo web al servicio de la enseñanza", "Diseño de materiales y recorridos", "Accesibilidad y uso desde el celular"],
    tecnologias: ["HTML", "CSS", "JavaScript", "Git/GitHub"],
    estado: "En desarrollo",
    enlaces: [{ t: "Ver la plataforma", u: "index.html" }, { t: "Código", u: "https://github.com/Sebastian5016/sebastian5016.github.io" }],
  },
  // Tarjetas de proyectos. `img`: captura real ("Captura") o dibujo ("Ilustración"/"Esquema").
  // Nunca usar algo que parezca captura de un sistema que no se puede ver.
  otros: [
    { nombre: "Sistema de Asistencias — ISFDyT N.º 46", tipo: "Gestión educativa", d: "Aplicación web para tomar asistencia por comisión y materia, con roles (dirección, preceptoría, docentes), justificación de faltas con certificado, alumnos en riesgo, informes en PDF/CSV e importación desde Excel. Estuvo en funcionamiento.", tec: "ASP.NET Core · Blazor · SQLite", estado: "Funcional", img: "assets/img/proyectos/asistencias-esquema.svg", imgTipo: "Esquema", imgAlt: "Esquema de la pantalla de toma de asistencia: lista de alumnos con estados presente, ausente, tarde y justificada." },
    { nombre: "Modo Rata — billetera personal", tipo: "Desarrollo propio", d: "App web instalable para ordenar gastos en Argentina: cuotas repartidas mes a mes, ahorros en dólares con la cotización del día, gastos fijos con aviso, lectura de tickets por foto y una mascota que acompaña. Sin cuentas: los datos quedan en el teléfono.", tec: "Next.js · App web instalable", estado: "Versión alpha", u: "https://mi-plata-alpha.vercel.app", img: "assets/img/proyectos/modo-rata-captura.jpg", imgTipo: "Captura", imgAlt: "Captura de la pantalla de inicio de Modo Rata en el celular: plata total, ingresos y gastos, tarjeta «Le ganaste a la inflación», ahorro en dólares y resumen del mes." },
    { nombre: "Tercer Tiempo 2024", tipo: "Sitio web", d: "Sitio que construí para talleres de estimulación cognitiva y socialización para adultos mayores: propuesta, beneficios, sedes con mapa, inscripción que arma el mensaje de WhatsApp y un juego de memoria en el navegador.", tec: "HTML · CSS · JavaScript", estado: "Publicado", u: "https://tercertiempo2024.com.ar", img: "assets/img/proyectos/tercer-tiempo-captura.jpg", imgTipo: "Captura", imgAlt: "Captura del sitio Tercer Tiempo en el celular: logo, botón «Quiero sumarme» y el título «Entrenar la memoria en buena compañía»." },
    { nombre: "Página de El Paisa Servicios Integrales", tipo: "Profesional", d: "Sitio web de mi emprendimiento técnico (electricidad, refrigeración, climatización y seguridad electrónica), con servicios, preguntas frecuentes y contacto directo.", tec: "HTML · CSS", estado: "En uso", u: "https://sebastian5016.github.io/ELPAISA/", img: "assets/img/proyectos/el-paisa-captura.jpg", imgTipo: "Captura", imgAlt: "Captura de la portada del sitio de El Paisa: Servicios Integrales de Reparación y Mantenimiento." },
    { nombre: "TecnoMayores — «Tecnología a tu ritmo»", tipo: "Educativo", d: "Programa propio de inclusión digital para adultos mayores: celular, WhatsApp, trámites y seguridad, con cursos online paso a paso.", tec: "Next.js · Supabase", estado: "En curso", u: "proyecto.html?id=tecnomayores", img: "assets/img/proyectos/tecnomayores-ilustracion.svg", imgTipo: "Ilustración", imgAlt: "Dibujo de un celular con una lección paso a paso y el lema Tecnología a tu ritmo." },
    // Proyecto PLANIFICADO (elegido 2026-12-04): todavía no está construido. No agregar capturas, links ni resultados hasta que exista.
    { nombre: "Estación meteorológica escolar", tipo: "Robótica · Propuesta", d: "Proyecto planificado, todavía no construido. Arduino mide temperatura, humedad, presión y luz (DHT22, BMP280 y LDR) y envía las lecturas por USB; un programa en Python las guarda en SQLite, arma gráficos y exporta CSV. En clase, los estudiantes analizarían datos reales de su escuela.", tec: "Arduino · Python · SQLite · matplotlib", estado: "En diseño", img: "assets/img/proyectos/estacion-meteorologica-esquema.svg", imgTipo: "Esquema", imgAlt: "Esquema del proyecto: sensores conectados a un Arduino, que envía datos por USB a un programa en Python que guarda y grafica." },
    { nombre: "Proyectos didácticos", tipo: "Educativo", d: "Programación, bases de datos, redes, web y seguridad, con consigna, código y actividad para el aula.", tec: "Python · SQL · HTML · JavaScript", estado: "Publicado", u: "proyectos.html?tipo=educativo", img: "assets/img/evidencias/proyecto-codigo.jpg", imgTipo: "", imgAlt: "" },
    { nombre: "Semáforo con Arduino", tipo: "Robótica", d: "Primer proyecto de programación física: LEDs, pines digitales y funciones.", tec: "Arduino · C++", estado: "En desarrollo", u: "proyecto.html?id=semaforo-arduino", img: "assets/img/evidencias/arduino.jpg", imgTipo: "", imgAlt: "" },
  ],


  // Formación (estado explícito)
  formacion: [
    { grupo: "Formación universitaria", t: "Licenciatura en Educación", i: "Universidad FASTA (UFASTA)", a: "", estado: "en curso" },
    { grupo: "Formación superior", t: "Analista Programador en Desarrollo de Aplicaciones", i: "ISFDyT N.º 46, Ramos Mejía · todas las materias aprobadas", a: "2026", estado: "en trámite", destacado: true },
    { grupo: "Formación docente", t: "Tramo pedagógico de nivel superior", i: "", a: "", estado: "completo" },
    { grupo: "Formación tecnológica", t: "Programa de Formación en Ciberseguridad – Nivel Básico", i: "Universidad Nacional del Nordeste (UNNE) · curso virtual, 20 h", a: "2026", estado: "certificado" },
    { grupo: "Formación superior", t: "Técnico Superior en Seguridad Institucional", i: "", a: "2009", estado: "obtenido" },
    { grupo: "Formación técnica", t: "Técnico en Refrigeración Industrial", i: "Universidad Tecnológica Nacional (UTN)", a: "2014", estado: "obtenido" },
    { grupo: "Formación complementaria", t: "CGSA Software y CGSA Security", i: "Hikvision", a: "", estado: "certificado" },
    { grupo: "Formación complementaria", t: "Primeros Auxilios Psicológicos y Emocionales", i: "Facultad de Medicina, UNNE · 20 h", a: "2023", estado: "certificado" },
    { grupo: "Formación complementaria", t: "Prevención del suicidio y conductas autolesivas", i: "Facultad de Medicina, UNNE · 20 h", a: "2023", estado: "certificado" },
  ],
  estadosFormacion: { "obtenido": "Título obtenido", "certificado": "Certificación obtenida", "en trámite": "Título en trámite", "completo": "Completo", "en curso": "En curso" },
  credenciales: [{ t: "Inscripción docente DGCyE", d: "Listado 108 A 2027" }],
  idiomas: [{ t: "Español", n: "Nativo" }, { t: "Inglés", n: "Intermedio (B1)" }],

  // Competencias y tecnologías (compacto)
  competencias: [
    { t: "Pedagógicas", items: ["Planificación", "Comunicación clara", "Acompañamiento", "Aprendizaje basado en problemas", "Trabajo por proyectos", "Alfabetización digital"] },
    { t: "Profesionales", items: ["Organización", "Coordinación", "Liderazgo", "Trabajo en equipo", "Resolución de problemas"] },
  ],
  tecnologias: [
    { t: "Programación", items: ["Python", "C", "C++", "Java", "JavaScript", "VB.NET"] },
    { t: "Desarrollo web", items: ["HTML", "CSS", "React", "Next.js", "Node.js", "Express"] },
    { t: "Bases de datos", items: ["MySQL", "SQL Server", "PostgreSQL", "Prisma"] },
    { t: "Tecnología educativa", items: ["Arduino", "IA", "Herramientas digitales", "Plataformas educativas"] },
    { t: "Otros", items: ["Redes", "POO", "PLC", "SAP"] },
  ],

  // Cierre
  ctaTitulo: "¿Buscás un docente de Informática, NTICx o Tecnología?",
  ctaTexto: "Estoy disponible para incorporarme a instituciones educativas, proyectos institucionales y propuestas de formación tecnológica.",
};
