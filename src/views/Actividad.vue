<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Evaluación de conocimientos sobre contenidos, normativa y medición digital',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> evaluar la comprensión de los conceptos relacionados con la gestión de contenidos digitales, el cumplimiento normativo, la analítica y los indicadores de rendimiento, mediante la aplicación de conocimientos para el seguimiento, la evaluación y la optimización de estrategias digitales.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es un criterio adecuado para seleccionar el formato de un contenido digital?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La cantidad de recursos guardados en carpetas digitales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El propósito comunicativo y el público al que se dirige.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La frecuencia de mantenimiento de los equipos empleados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El número de aplicaciones instaladas en algunos equipos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Qué acción corresponde a la etapa de revisión de un contenido digital?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Publicar el archivo en todas las plataformas existentes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar versiones anteriores sin comprobar su utilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Distribuir el contenido sin comprobar su calidad previa.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Verificar la ortografía, la redacción y la calidad técnica.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Cuál es la finalidad del control de versiones en la gestión de contenidos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Diferenciar las modificaciones y versiones de un recurso.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Aumentar el total de archivos publicados en cada entorno.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reemplazar todos los procedimientos de revisión de obras.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Borrar los archivos anteriores después de su publicación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué principio de arquitectura de la información permite organizar contenidos según su importancia y relación?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La accesibilidad del medio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La escalabilidad del medio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La jerarquía del contenido.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La consistencia del diseño.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué característica favorece una navegación funcional en un entorno digital?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Permitir localizar información y volver a varias secciones.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Reunir todas las categorías sin ninguna distinción visible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Cambiar continuamente las etiquetas de los menús digitales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Limitar los enlaces internos a la página inicial del sitio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Qué debe comprobarse antes de utilizar una fotografía de terceros en un contenido comercial?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El tamaño de la imagen y sus formatos disponibles para uso.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La popularidad de la imagen y sus visualizaciones públicas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Los permisos y las condiciones legales para su utilización.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La antigüedad de la imagen y los comentarios que ya recibe.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué criterio debe aplicarse al recopilar datos personales mediante un formulario digital?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Solicitar datos extra para futuras campañas promocionales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Compartir los registros con todas las áreas de un negocio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Conservar datos privados sin revisar su finalidad inicial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Recopilar solo los datos necesarios para un fin declarado.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué condición debe cumplirse al presentar productos en una tienda virtual?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Destacar la publicidad por encima de las condiciones de venta.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Informar las características, precios y disponibilidad reales.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Publicar beneficios sin precisar las condiciones de la oferta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Modificar los precios después de iniciar el proceso de compra.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué práctica favorece la gestión responsable de la información digital?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Autorizar a todo el personal a modificar los registros.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Conservar copias distintas sin identificar su vigencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Asignar permisos de acceso según las responsabilidades.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Compartir datos sin definir unas medidas de protección.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Cuál es uno de los propósitos de la analítica digital?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reconocer tendencias y fundamentar decisiones con datos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Sustituir objetivos por todos los registros disponibles.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Garantizar resultados positivos para todas las campañas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Evitar comparar los resultados obtenidos entre periodos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Qué acción contribuye a mejorar la calidad de los datos antes de analizarlos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Agrupar registros sin diferenciar sus fuentes originales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Detectar duplicados, datos ausentes y errores de ingreso.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Cambiar los valores hasta alcanzar las metas proyectadas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Seleccionar solo los registros con resultados favorables.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Cuál es la secuencia utilizada para orientar decisiones mediante la analítica digital?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Decisión, interpretación, resultado y dato.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Resultado, decisión, dato e interpretación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Interpretación, dato, decisión y resultado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Dato, resultado, interpretación y decisión.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            'Un anuncio registra 500 clics y 20.000 impresiones. ¿Cuál es su tasa de clics (CTR)?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '0,5 %.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '1,5 %.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '3,5 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '2,5 %.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            'Una actividad digital obtiene 40 conversiones a partir de 1.000 visitas. ¿Cuál es su tasa de conversión?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '2 %.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '4 %.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '5 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '8 %.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            'Una actividad requiere una inversión de $600.000 y genera 120 adquisiciones. ¿Cuál es el costo por adquisición (CPA)?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '$4.000.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '$4.500.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '$5.000.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '$6.000.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            'Una actividad genera ingresos de $1.500.000 y tiene una inversión total de $1.000.000, sin otros costos. ¿Cuál es su retorno de la inversión (ROI)?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '50 %.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: '25 %.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '75 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '10 %.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Qué condición permite realizar comparaciones consistentes durante el seguimiento de indicadores?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cambiar los métodos de cálculo en cada periodo evaluado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Utilizar criterios uniformes de medición entre periodos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Comparar los registros expresados en unidades distintas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Priorizar solamente resultados aparentemente favorables.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué debe hacerse antes de establecer un ajuste ante una desviación del rendimiento digital?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Modificar al mismo tiempo todos los canales disponibles.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cambiar las metas para que coincidan con los resultados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Suspender las acciones sin revisar las cifras obtenidas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Verificar todos los datos y las condiciones de medición.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué acción corresponde a la etapa de medición en un proceso de optimización digital?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Recopilar datos después del ajuste para medir sus efectos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Elegir canales nuevos sin consultar resultados anteriores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Cambiar todos los indicadores utilizados en la evaluación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Concluir sin contrastar los resultados previos y actuales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Cuál es la función de un informe de resultados en la mejora continua?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sustituir el análisis de indicadores por opiniones generales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Incluir únicamente valores superiores a las cifras previstas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Organizar indicadores y hallazgos para apoyar las decisiones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Garantizar mejoras instantáneas con cada ajuste ya realizado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
