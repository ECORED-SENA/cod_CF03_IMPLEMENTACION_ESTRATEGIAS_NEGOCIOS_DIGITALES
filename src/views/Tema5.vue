<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 5
        h1 Fundamentos de la analítica digital	
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t5/img1.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p.mb-0 La analítica digital comprende los métodos utilizados para recopilar, organizar, procesar e interpretar datos generados en sitios web, redes sociales, aplicaciones y otras plataformas digitales. Su finalidad es transformar estos registros en información útil para comprender el comportamiento de las actividades, identificar tendencias y apoyar la toma de decisiones mediante resultados fundamentados.
      #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.1 Concepto, propósito y fuentes de datos	
      p.mb-5 La analítica digital permite examinar datos de diferentes plataformas para identificar comportamientos, tendencias y variaciones en los resultados, considerando su calidad y relación con los objetivos establecidos (Leung, 2022). Su aplicación contribuye a las siguientes actividades:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t5/img2.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Comportamiento de los usuarios
                    p.mb-0.text-center Identificar acciones e interacciones en medios digitales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Identificación de tendencias
                    p.mb-0.text-center Reconocer patrones en las actividades digitales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Comparación de resultados
                    p.mb-0.text-center Identificar cambios entre diferentes periodos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Variaciones del rendimiento
                    p.mb-0.text-center Detectar aumentos y disminuciones en los resultados.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Oportunidades de mejora
                    p.mb-0.text-center Identificar aspectos que requieren ajustes.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Toma de decisiones
                    p.mb-0.text-center Fundamentar decisiones con los datos analizados.
      p.mb-5 Las fuentes de datos se diferencian por el entorno donde se generan y la información que permiten recopilar:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 3.
                span Fuentes de datos digitales
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Fuente
                      th.texto-left Información que puede generar
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Sitio web
                      td.texto-left Visitas, páginas consultadas, sesiones e interacciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tienda virtual
                      td.texto-left Productos consultados, pedidos y operaciones.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Redes sociales
                      td.texto-left Interacciones, alcance y visualizaciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Correo electrónico
                      td.texto-left Envíos, aperturas, clics y respuestas.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Aplicaciones
                      td.texto-left Uso de funciones, sesiones e interacciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Publicidad digital
                      td.texto-left Impresiones, clics y resultados de campañas.
          p.mb-0 Las fuentes deben seleccionarse según la actividad analizada, identificando qué información se necesita, dónde obtenerla y con qué propósito.
          Separador
          #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 5.2 Recopilación, organización y análisis de datos	
      p.mb-5 La recopilación de datos permite obtener información de diferentes fuentes, que debe organizarse y verificarse para garantizar análisis confiables. Este proceso considera los periodos de medición, las variables y la frecuencia de actualización, mediante la siguiente secuencia:
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Definir la información requerida
                    p.mb-0 Se determina qué datos se necesitan de acuerdo con el propósito del análisis. También se identifican las variables y los periodos que permitirán evaluar los resultados.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img9.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img10.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Recopilar datos
                    p.mb-0 Se obtiene la información de las fuentes seleccionadas, considerando las herramientas disponibles, el periodo analizado y la frecuencia con la que se actualizan los registros.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Organizar la información
                    p.mb-0 Se estructuran los registros para facilitar su consulta y comparación. Pueden utilizarse campos como fecha, fuente, variable, valor y periodo, según las características de la información.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img11.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img12.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Verificar la calidad
                    p.mb-0 Se revisan los registros para identificar datos duplicados, valores ausentes, errores de digitación, periodos inconsistentes o diferencias en las unidades utilizadas.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Analizar los datos
                    p.mb-0 Se realizan operaciones que permiten comparar resultados, identificar variaciones y reconocer tendencias. Los datos deben interpretarse considerando el propósito del análisis y las condiciones en que fueron obtenidos.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img13.png', alt='' style="width: 300px").m-auto
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img14.png')})` }")
        .bloque-texto-g__texto.p-4
          p La organización de los registros permite comparar los resultados obtenidos durante diferentes periodos:
          br
          br
          h5 Ejemplo aplicado
          br
          p Los datos de visitas a un sitio web se organizan de la siguiente manera:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 4.
                span Registro de visitas a un sitio web
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Fecha
                      th.ajuste-border-tabla.texto-left Fuente
                      th.ajuste-border-tabla.texto-left Variable
                      th.texto-left Valor
                  tbody
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Semana 1
                      td.ajuste-border-tabla.texto-left Sitio web
                      td.ajuste-border-tabla.texto-left Visitas
                      td.texto-left 2.500
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Semana 2
                      td.ajuste-border-tabla.texto-left Sitio web
                      td.ajuste-border-tabla.texto-left Visitas
                      td.texto-left 2.850
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Semana 3
                      td.ajuste-border-tabla.texto-left Sitio web
                      td.ajuste-border-tabla.texto-left Visitas
                      td.texto-left 3.100
          p.mb-5 Esta estructura facilita la identificación de variaciones entre periodos y la realización de cálculos posteriores.
          .box___color-text-imgleft.color___6(data-aos="zoom-in").mb-5
            .row.align-items-center
              .col-xl-auto
                figure
                  img(src='@/assets/curso/temas/t5/img15.png', alt='' style="width: 500px").m-auto
              .col-xl.fit___box_container
                p El análisis de datos puede incluir las siguientes operaciones:
                ul.fa-ul.estilo___ul.mb-0
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Comparación entre periodos. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Identificación de variaciones. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Clasificación de resultados. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Agrupación de información. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Cálculo de valores. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Identificación de tendencias. 
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Relación entre diferentes variables. 
      p.mb-0 La interpretación de los datos debe considerar el contexto y el propósito de la medición, ya que las variaciones no siempre representan mejoras o deterioros del rendimiento.
      Separador
      #t_5_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.3 Uso de la analítica para la toma de decisiones	
      p.mb-5 La analítica digital permite fundamentar decisiones, identificar oportunidades de mejora y establecer prioridades mediante la interpretación de resultados según los objetivos y las condiciones de la actividad. Este proceso comprende la siguiente secuencia:
      .bg___color_3
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Dato
                    p.mb-0 Se identifica el registro obtenido de una fuente digital, como el número de visitas a un sitio web durante un periodo determinado.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img16.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img17.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Resultado
                    p.mb-0 Se organiza y compara el dato con otros registros para identificar diferencias, variaciones o comportamientos que puedan analizarse.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Interpretación
                    p.mb-0 Se examina el significado del resultado, considerando las actividades realizadas, las condiciones del periodo y su relación con el propósito del análisis.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img18.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t5/img19.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Decisión
                    p.mb-0 Se determina si es necesario mantener las acciones desarrolladas, realizar ajustes o establecer nuevas prioridades a partir de la interpretación obtenida.
      p.mb-5 Una variación en las visitas de un sitio web permite comprender cómo se relacionan los datos con las decisiones:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___3.fit___box_1(data-aos="fade-right")
            h5 Ejemplo aplicado
            p.mb-0 Una variación en el número de visitas de un sitio web constituye inicialmente un dato. Al compararla con periodos anteriores, puede convertirse en un resultado observable. Su interpretación requiere analizar posibles relaciones con las actividades realizadas y, posteriormente, determinar si se necesita alguna acción.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t5/img20.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t5/img21.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1(data-aos="fade-left").mb-3
            p.mb-0 La toma de decisiones no debe fundamentarse en un único registro aislado. Cuando la información lo permita, es conveniente analizar tendencias, comparar periodos y relacionar diferentes variables.
          p.mb-0 Para interpretar los resultados de manera adecuada, se consideran los siguientes criterios:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t5/img22.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img23.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Magnitud
                    p.mb-0.text-center Permite identificar el tamaño de la variación registrada en los resultados analizados.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img24.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Tendencia
                    p.mb-0.text-center Indica si el comportamiento de los resultados es creciente, decreciente o estable.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img25.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Comparación
                    p.mb-0.text-center Establece las diferencias de los resultados frente a otro periodo, canal o referencia.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img26.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Contexto
                    p.mb-0.text-center Considera las condiciones en las que se obtuvo el resultado para facilitar su interpretación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img27.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Relevancia
                    p.mb-0.text-center Determina la relación del resultado obtenido con la actividad que se está analizando.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img28.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Acción
                    p.mb-0.text-center Permite establecer una decisión a partir de la interpretación de los resultados obtenidos.
      p.mb-0 La analítica permite identificar oportunidades de optimización y establecer ajustes cuando los resultados están por debajo de lo esperado.

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
