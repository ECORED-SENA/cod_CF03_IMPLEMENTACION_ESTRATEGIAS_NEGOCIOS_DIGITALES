export default {
  global: {
    Name: 'Contenidos, normativa y medición digital',
    Description:
      'Este componente aborda la creación y gestión de contenidos digitales, la organización de la información, el marco normativo aplicable y las condiciones del comercio electrónico y la protección de datos. Asimismo, desarrolla los fundamentos de la analítica digital, las métricas y los indicadores de rendimiento para facilitar el seguimiento, la evaluación de resultados y la optimización de las acciones digitales.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Creación y gestión de contenidos digitales',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Concepto, características y tipos de contenido digital	',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Planificación y producción de contenidos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Gestión, actualización y control de contenidos',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Arquitectura y organización de la información digital	',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Principios de arquitectura de información',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Estructura, clasificación y jerarquía de contenidos',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Navegación, accesibilidad y organización según el medio',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Marco normativo de los entornos digitales',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Fundamentos legales en internet',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Propiedad intelectual y derechos de autor',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Protección de datos y comunicación comercial	',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Comercio electrónico y uso responsable de la información',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Fundamentos y condiciones del comercio electrónico',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Comunicación y operaciones comerciales digitales',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Buenas prácticas en el manejo de información	',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Fundamentos de la analítica digital',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Concepto, propósito y fuentes de datos	',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Recopilación, organización y análisis de datos',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Uso de la analítica para la toma de decisiones	',
            hash: 't_5_3',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Métricas, indicadores y rendimiento digital	',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Métricas digitales e indicadores KPI',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Cálculo de indicadores de rendimiento	',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Interpretación de resultados y optimización',
            hash: 't_6_3',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Seguimiento y evaluación del rendimiento digital',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Métodos de seguimiento de resultados	',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Comparación de resultados y parámetros de evaluación	',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Identificación de desviaciones y oportunidades de mejora',
            hash: 't_7_3',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Optimización y presentación de resultados digitales	',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo: 'Procesos de optimización basados en datos',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo: 'Organización y presentación de resultados',
            hash: 't_8_2',
          },
          {
            numero: '8.3',
            titulo: 'Informes y toma de decisiones para la mejora continua	',
            hash: 't_8_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Accesibilidad digital',
      significado:
        'condición que facilita el acceso, la comprensión y la utilización de contenidos digitales por diferentes usuarios.',
    },
    {
      termino: 'Analítica digital',
      significado:
        'proceso de recopilación, organización e interpretación de datos para evaluar actividades digitales y fundamentar decisiones.',
    },
    {
      termino: 'Arquitectura de la información',
      significado:
        'organización, estructuración y relación de contenidos para facilitar su localización y consulta en entornos digitales.',
    },
    {
      termino: 'Comercio electrónico',
      significado:
        'realización de actividades comerciales mediante plataformas y sistemas digitales.',
    },
    {
      termino: 'Contenido digital',
      significado:
        'información creada, transformada o presentada mediante tecnologías digitales para su almacenamiento, distribución y consulta.',
    },
    {
      termino: 'Conversión',
      significado:
        'acción realizada por un usuario que cumple una condición previamente definida, como una compra, un registro o una solicitud.',
    },
    {
      termino: 'Costo por adquisición (CPA)',
      significado:
        'indicador que relaciona la inversión realizada con el número de adquisiciones obtenidas.',
    },
    {
      termino: 'Desviación',
      significado:
        'diferencia entre el resultado de un indicador y el parámetro establecido como referencia.',
    },
    {
      termino: 'Indicador clave de rendimiento (KPI)',
      significado:
        'métrica seleccionada para evaluar el cumplimiento de un objetivo específico.',
    },
    {
      termino: 'Métrica digital',
      significado:
        'valor cuantificable utilizado para medir comportamientos o resultados de actividades digitales.',
    },
    {
      termino: 'Optimización',
      significado:
        'proceso de identificación, implementación y evaluación de ajustes orientados a mejorar el rendimiento digital.',
    },
    {
      termino: 'Propiedad intelectual',
      significado:
        'conjunto de derechos relacionados con determinadas creaciones del intelecto y otros bienes protegidos legalmente.',
    },
    {
      termino: 'Retorno de la inversión (ROI)',
      significado:
        'indicador que relaciona el resultado económico obtenido con la inversión realizada.',
    },
    {
      termino: 'Tasa de clics (CTR)',
      significado:
        'porcentaje que relaciona la cantidad de clics con el número de impresiones de un contenido o anuncio.',
    },
    {
      termino: 'Tasa de conversión',
      significado:
        'porcentaje de acciones que cumplen una condición definida respecto al total utilizado como base de medición.',
    },
  ],
  referencias: [
    {
      referencia:
        'Artes y Medios. (2026, 30 de abril). ¿Qué son las métricas en marketing digital y por qué son clave para crecer? ',
      link: 'https://artesymedios.com/que-son-las-metricas-en-marketing-digital/',
    },
    {
      referencia:
        'Congreso de Colombia. (1982, 28 de enero). Ley 23 de 1982. Sobre derechos de autor. ',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=3431',
    },
    {
      referencia:
        'Congreso de Colombia. (1999, 18 de agosto). Ley 527 de 1999. Por medio de la cual se define y reglamenta el acceso y uso de los mensajes de datos, del comercio electrónico y de las firmas digitales, y se establecen las entidades de certificación y se dictan otras disposiciones.  ',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=4276',
    },
    {
      referencia:
        'Congreso de Colombia. (2011, 12 de octubre). Ley 1480 de 2011. Por medio de la cual se expide el Estatuto del Consumidor y se dictan otras disposiciones. ',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=44306',
    },
    {
      referencia:
        'Congreso de Colombia. (2012, 17 de octubre). Ley 1581 de 2012. Por la cual se dictan disposiciones generales para la protección de datos personales. ',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981',
    },
    {
      referencia:
        'Google. (s. f.-a). CPA medio: definición. Ayuda de Google Ads.',
      link: 'https://support.google.com/google-ads/answer/6396841?hl=es',
    },
    {
      referencia:
        'Google. (s. f.-b). Retorno de la inversión (ROI). Ayuda de Google Ads.',
      link: 'https://support.google.com/google-ads/answer/14090?hl=es-419',
    },
    {
      referencia:
        'Leung, A. X. (2022, 26 de enero). What is digital analytics? Definition, examples, & tools. Amplitude. ',
      link: 'https://amplitude.com/blog/digital-analytics',
    },
    {
      referencia:
        'Montoro, M. (2020, 27 de enero). ¿Qué son las buenas prácticas y para qué sirven? ATS. ',
      link: 'https://ats.edu.uy/buenas-practicas/',
    },
    {
      referencia:
        'Patel, N. (2024, 1 de diciembre). Contenido digital: guía completa para destacar en 2025. Neil Patel. ',
      link: 'https://neilpatel.com/es/blog/contenido-digital/',
    },
    {
      referencia:
        'Tankala, S. (2023, 3 de septiembre). Information architecture vs. sitemaps. Nielsen Norman Group. ',
      link: 'https://www.nngroup.com/articles/information-architecture-sitemaps/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06. Responsable del ecosistema virtual de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Joinner Enrique Osorio Martinez',
          cargo: 'Experto temático',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paula Marcela Vidal Quintero',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Fredy Fabian Ortiz Segura',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Robinson Javier Ordoñez Barreiro',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
