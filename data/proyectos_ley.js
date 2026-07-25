// Corpus: Proyectos de Ley sobre Participación Ciudadana - Congreso del Perú
const PROYECTOS = [
  {
    id: "PL-04187",
    titulo: "Ley de Participación y Control Ciudadano",
    resumen: `El Proyecto de Ley 04187 propone modificar la Ley 26300 de Participación y Control Ciudadanos. 
    Establece mecanismos de democracia directa: iniciativa legislativa ciudadana, referéndum, revocatoria de autoridades, 
    remoción de autoridades y demanda de rendición de cuentas. Requiere firmas del 0.3% del padrón electoral para 
    iniciativas legislativas. Fortalece la participación de organizaciones sociales de base, juntas vecinales y 
    comunidades campesinas en procesos de consulta pública. Promueve la creación de espacios de diálogo entre 
    el Estado y la ciudadanía para la formulación de políticas públicas locales.`,
    temas: ["democracia directa", "iniciativa ciudadana", "referéndum", "revocatoria", "organizaciones sociales"]
  },
  {
    id: "PL-05678",
    titulo: "Ley de Presupuesto Participativo Fortalecido",
    resumen: `El Proyecto de Ley 05678 amplía y fortalece el presupuesto participativo en gobiernos regionales 
    y locales. Establece que al menos el 30% del presupuesto de inversión municipal debe decidirse mediante 
    asambleas ciudadanas. Crea el Comité de Vigilancia Ciudadana con representantes de organizaciones vecinales, 
    comunidades campesinas, asociaciones de mujeres y jóvenes. Incorpora mecanismos digitales de participación 
    para ciudadanos en zonas alejadas. Obliga a las municipalidades a publicar los resultados de las asambleas 
    en plataformas digitales accesibles. Establece sanciones para autoridades que no implementen los acuerdos 
    del presupuesto participativo.`,
    temas: ["presupuesto participativo", "municipalidades", "inversión local", "vigilancia ciudadana", "transparencia"]
  },
  {
    id: "PL-07234",
    titulo: "Ley de Consulta Ciudadana en Proyectos de Inversión",
    resumen: `El Proyecto de Ley 07234 establece la obligatoriedad de consulta ciudadana previa a la aprobación 
    de proyectos de inversión pública y privada que afecten a comunidades. Aplica a proyectos mineros, energéticos, 
    de infraestructura vial y proyectos inmobiliarios de gran escala. Crea mesas de diálogo multiactor con 
    participación de comunidades afectadas, gobierno local, empresa y sociedad civil organizada. El proceso 
    de consulta debe realizarse en idiomas locales (quechua, aymara, etc.) cuando la comunidad lo requiera. 
    Establece plazos máximos de 90 días para el proceso de consulta. Los acuerdos alcanzados son vinculantes 
    para el Estado y la empresa inversora.`,
    temas: ["consulta previa", "proyectos de inversión", "comunidades", "minería", "infraestructura", "diálogo"]
  },
  {
    id: "PL-08901",
    titulo: "Ley de Transparencia y Acceso a la Información Pública Digital",
    resumen: `El Proyecto de Ley 08901 moderniza la Ley 27806 de Transparencia y Acceso a la Información Pública. 
    Obliga a todas las entidades del Estado a publicar en formato abierto y descargable sus contratos, 
    presupuestos ejecutados, nóminas y declaraciones de intereses. Crea el Portal Único del Estado con motor 
    de búsqueda avanzado. Establece que las solicitudes de información deben responderse en máximo 7 días hábiles 
    (reducción de 15 a 7 días). Incorpora la figura del Defensor de la Transparencia en cada región. 
    Sanciona con suspensión a funcionarios que obstaculicen el acceso a información. Promueve la participación 
    ciudadana en la fiscalización de obras públicas mediante plataformas digitales.`,
    temas: ["transparencia", "acceso a información", "datos abiertos", "fiscalización ciudadana", "gobierno digital"]
  },
  {
    id: "PL-09456",
    titulo: "Ley de Fortalecimiento de Juntas Vecinales y Organizaciones Comunitarias",
    resumen: `El Proyecto de Ley 09456 reconoce jurídicamente a las juntas vecinales y organizaciones 
    comunitarias como actores fundamentales del desarrollo local. Establece su registro obligatorio en 
    municipalidades y su incorporación en los Consejos de Coordinación Local. Les otorga capacidad de 
    presentar proyectos al presupuesto participativo de manera directa. Crea fondos de fortalecimiento 
    organizacional con S/ 5,000 anuales por junta vecinal activa. Obliga a los gobiernos locales a 
    convocar a las juntas vecinales en decisiones sobre zonificación, obras y servicios públicos. 
    Establece mecanismos de rendición de cuentas de las propias organizaciones hacia sus vecinos.`,
    temas: ["juntas vecinales", "organizaciones comunitarias", "desarrollo local", "coordinación local", "rendición de cuentas"]
  },
  {
    id: "PL-11023",
    titulo: "Ley de Participación Ciudadana Digital e Inclusión",
    resumen: `El Proyecto de Ley 11023 establece el derecho a la participación ciudadana digital como 
    extensión del derecho a la participación política. Crea la Plataforma Nacional de Participación Ciudadana 
    (PLANPAR) donde los ciudadanos pueden proponer, debatir y votar políticas públicas. El Estado garantiza 
    acceso gratuito a internet en locales municipales para participación digital. Incorpora mecanismos de 
    participación para personas con discapacidad, adultos mayores y poblaciones rurales. Establece cuotas 
    de participación de jóvenes (18-29 años) en espacios de decisión local del 30%. Crea el observatorio 
    ciudadano digital para monitorear el cumplimiento de compromisos gubernamentales.`,
    temas: ["participación digital", "inclusión", "jóvenes", "discapacidad", "plataforma digital", "monitoreo ciudadano"]
  },
  {
    id: "PL-12345",
    titulo: "Ley de Cabildos Abiertos y Audiencias Públicas Obligatorias",
    resumen: `El Proyecto de Ley 12345 regula y hace obligatorios los cabildos abiertos y audiencias públicas 
    en los tres niveles de gobierno. Los gobiernos regionales deben realizar mínimo 4 audiencias públicas 
    anuales por provincia. Las municipalidades provinciales realizarán cabildos abiertos trimestrales. 
    Las decisiones de mayor impacto (aprobación de presupuesto, concesiones, cambios de zonificación) 
    requieren audiencia pública previa. Se garantiza la participación de representantes de organizaciones 
    de mujeres, comunidades indígenas, personas con discapacidad y jóvenes. Los acuerdos de los cabildos 
    son de cumplimiento obligatorio por las autoridades y deben reportarse en el plazo de 60 días.`,
    temas: ["cabildo abierto", "audiencias públicas", "gobierno regional", "municipalidades", "decisiones públicas"]
  },
  {
    id: "PL-13789",
    titulo: "Ley de Rendición de Cuentas Participativa y Vigilancia Social",
    resumen: `El Proyecto de Ley 13789 establece el sistema de rendición de cuentas participativa en 
    todos los niveles de gobierno. Crea Comités de Vigilancia Social elegidos democráticamente en cada 
    municipio con representantes de la sociedad civil. Estos comités tienen acceso irrestricto a 
    documentos de gestión, contratos y expedientes de obras. Se establece el informe semestral de gestión 
    ante la ciudadanía como obligación de alcaldes y gobernadores regionales. Crea el Premio Nacional 
    a la Gestión Participativa para reconocer buenas prácticas. Establece que los ciudadanos que detecten 
    irregularidades en obras públicas pueden denunciar directamente ante la Contraloría mediante aplicación móvil.`,
    temas: ["rendición de cuentas", "vigilancia social", "contraloría", "obras públicas", "gestión participativa", "corrupción"]
  }
];

module.exports = PROYECTOS;
