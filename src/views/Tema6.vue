<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 6
        h1 Métricas, indicadores y rendimiento digital	
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las métricas y los indicadores permiten cuantificar y analizar los resultados obtenidos en diferentes actividades digitales. Su utilización facilita la comparación de datos, la identificación de variaciones y la evaluación del rendimiento frente a propósitos definidos. Para seleccionar los indicadores adecuados, es necesario comprender su relación con los objetivos y reconocer qué información resulta relevante para la toma de decisiones.
      #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.1 Métricas digitales e indicadores KPI
      p.mb-5 Las métricas digitales permiten medir resultados como visitas, interacciones, clics, conversiones, costos e ingresos (Artes y Medios, 2026). Cuando una métrica es relevante para evaluar un objetivo, puede utilizarse como indicador clave de rendimiento (KPI). Entre las principales métricas se encuentran:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t6/img2.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.color___4.fit___box_1(data-aos="fade-left")
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Alcance:] personas o cuentas que reciben o visualizan un contenido.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Impresiones:] veces que se presenta un contenido o anuncio.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Interacciones:] reacciones, comentarios o contenidos compartidos.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Clics:] veces que se selecciona un enlace o elemento interactivo.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Visitas:] accesos a un sitio o recurso digital.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Conversiones:] acciones definidas, como compras, registros o solicitudes.
      p.mb-5 Las métricas pueden agruparse según el comportamiento o resultado que permiten cuantificar:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 5.
                span Clasificación de las métricas digitales
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Categoría
                      th.texto-left Ejemplos
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Visibilidad
                      td.texto-left Alcance, impresiones y visualizaciones.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Interacción
                      td.texto-left Reacciones, comentarios y publicaciones compartidas.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tráfico
                      td.texto-left Visitas, sesiones y clics.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Conversión
                      td.texto-left Registros, solicitudes y compras.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Costos
                      td.texto-left Inversión y costo por resultado.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Resultados económicos
                      td.texto-left Ingresos, beneficio y retorno.
          p.mb-5 La diferencia entre una métrica y un KPI depende de su función frente al objetivo establecido:
          .box___color-text-imgleft(data-aos="zoom-in").mb-0
            .row.align-items-center
              .col-xl-auto
                figure
                  img(src='@/assets/curso/temas/t6/img3.png', alt='' style="width: 500px").m-auto
              .col-xl.fit___box_container
                h5 Ejemplo aplicado
                p Si el propósito de una actividad digital consiste en generar registros, la cantidad de registros obtenidos puede constituir un KPI relevante para evaluar su cumplimiento.
                ul.fa-ul.estilo___ul.mb-3
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | Métrica: valor cuantificable.
                  li.mb-0
                    span.fa-li
                      i.fas.fa-check-circle
                    | KPI: indicador seleccionado para evaluar el rendimiento frente a un propósito.
                p.mb-0 Por tanto, no toda métrica constituye necesariamente un KPI. Su importancia depende de la relación con el resultado que se desea evaluar.
      Separador
      #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.2 Cálculo de indicadores de rendimiento	
      p.mb-5 Los indicadores de rendimiento relacionan valores mediante fórmulas matemáticas para evaluar y comparar resultados digitales. Entre ellos se encuentran la tasa de clics, la tasa de conversión, el costo por adquisición y el retorno de la inversión, que se calculan de la siguiente manera:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t6/img4.png", alt="" style="width: 350px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Tasa de clics (CTR)").ajuste-cajaAcordion.ajuste-vineta
              p La tasa de clics o CTR (#[i Click Through Rate]) relaciona la cantidad de clics con el número de impresiones de un contenido o anuncio. Permite establecer qué proporción de las impresiones registradas corresponde a clics.
              .row.justify-content-center.mb-3(data-aos="zoom-in")
                .col-xl-8
                  .call-to-action__text
                    h5.mb-0 Fórmula: CTR = (Clics / Impresiones) × 100
            .row(titulo="Tasa de conversión").ajuste-cajaAcordion.ajuste-vineta
              p La tasa de conversión relaciona las conversiones obtenidas con el número de visitas o interacciones consideradas como base de medición. Su cálculo permite determinar el porcentaje de acciones que cumplen una condición previamente definida.
              .row.justify-content-center.mb-3(data-aos="zoom-in")
                .col-xl-8
                  .call-to-action__text
                    h5.mb-0 Fórmula: Tasa de conversión = (Conversiones / Visitas) × 100
            .row(titulo="Costo por adquisición (CPA)").ajuste-cajaAcordion.ajuste-vineta
              p El costo por adquisición o CPA (#[i Cost Per Acquisition]) relaciona la inversión realizada con el número de adquisiciones o conversiones obtenidas. Su cálculo permite establecer el costo promedio correspondiente a cada resultado considerado en la medición (Google, s. f.-a).
              .row.justify-content-center.mb-3(data-aos="zoom-in")
                .col-xl-8
                  .call-to-action__text
                    h5.mb-0 Fórmula: CPA = Inversión / Conversiones
            .row(titulo="Retorno de la inversión (ROI)").ajuste-cajaAcordion.ajuste-vineta
              p El retorno de la inversión o ROI (#[i Return on Investment]) permite evaluar el resultado económico de una actividad respecto a la inversión total considerada como costo. Su cálculo expresa porcentualmente la diferencia entre los ingresos obtenidos y esa inversión, dividida entre el monto invertido (Google, s. f.-b).
              .row.justify-content-center.mb-3(data-aos="zoom-in")
                .col-xl-8
                  .call-to-action__text
                    h5.mb-0 Fórmula: ROI = ((Ingreso obtenido − Inversión) / Inversión) × 100
      p.mb-5 El siguiente cálculo permite determinar la proporción de clics respecto a las impresiones de un anuncio:
      .box___color-text-imgleft.color___6(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t6/img5.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            h5 Ejemplo aplicado
            p Si un anuncio registra 500 clics y 20.000 impresiones:
            .row.justify-content-center.mb-3(data-aos="zoom-in")
                .col-xl-6
                  .call-to-action__text
                    h5.mb-0 CTR = (500 / 20.000) × 100 = 2,5 %
            p.mb-0 El resultado indica que los clics representan el 2,5 % de las impresiones registradas.
      p.mb-5 La tasa de conversión permite calcular el porcentaje de visitas que generaron una acción definida:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___5(data-aos="fade-right")
            h5 Ejemplo aplicado
            p Si se registran 1.000 visitas y 40 conversiones:
            .call-to-action__text
              h5.mb-0 Tasa de conversión = (40 / 1.000) × 100 = 4 %
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img6.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 El costo por adquisición permite relacionar la inversión con los resultados obtenidos:
      .box___color-text-imgleft.color___6(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t6/img7.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            h5 Ejemplo aplicado
            p Si una actividad registra una inversión de $600.000 y obtiene 120 conversiones:
            .row.justify-content-center.mb-3(data-aos="zoom-in")
                .col-xl-6
                  .call-to-action__text
                    h5.mb-0 CPA = $600.000 / 120 = $5.000
            p.mb-0 El resultado representa un costo promedio de $5.000 por adquisición.
      p.mb-5 El retorno de la inversión permite calcular porcentualmente el resultado económico frente al valor invertido:
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___3.fit___box_4(data-aos="fade-right")
            h5 Ejemplo aplicado
            p Si una actividad obtiene ingresos de $1.500.000 y requiere una inversión total de $1.000.000, sin otros costos:
            .call-to-action__text.color___6
              h5.mb-0 ROI = (($1.500.000 − $1.000.000) / $1.000.000) × 100 = 50 %
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img8.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t6/img9.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1(data-aos="fade-left").mb-3
            p.mb-0 Los resultados deben interpretarse de acuerdo con las condiciones y los criterios establecidos para la medición. Un indicador aislado no permite determinar por sí mismo si una actividad presenta un rendimiento adecuado.
          p.mb-0 El cálculo de estos indicadores requiere operaciones matemáticas que relacionan los datos registrados. Acceda al siguiente video para comprender cómo se calculan la tasa de clics (CTR), la tasa de conversión, el costo por adquisición (CPA) y el retorno de la inversión (ROI), mediante fórmulas y ejemplos numéricos aplicados a la evaluación del rendimiento digital:
      figure(data-aos="zoom-in").mb-0
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/AXKK2T7Onyw" title="Cálculo de indicadores de rendimiento digital: CTR, conversión, CPA y ROI" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption.fit___figcaption-video Video. “Cálculo de indicadores de rendimiento digital: CTR, conversión, CPA y ROI”
      Separador
      #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.3 Interpretación de resultados y optimización
      p La interpretación de resultados permite explicar el comportamiento de los indicadores y reconocer relaciones entre sus valores. Su lectura conjunta considera el propósito de la medición y las condiciones de la actividad, antes de establecer conclusiones sobre el rendimiento digital o proponer ajustes.
      p.mb-5 El comportamiento de los indicadores puede describirse mediante las siguientes categorías:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t6/img10.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Resultado favorable
                    p.mb-0.text-center El valor presenta un comportamiento acorde con el propósito establecido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Resultado inferior
                    p.mb-0.text-center El valor se encuentra por debajo del parámetro utilizado como referencia.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Resultado superior
                    p.mb-0.text-center El valor supera la referencia disponible para realizar la comparación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Resultado estable
                    p.mb-0.text-center El valor no presenta cambios significativos durante el periodo analizado.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t6/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Resultado variable
                    p.mb-0.text-center El valor presenta fluctuaciones entre periodos que requieren una revisión más detallada.
      p.mb-5 La interpretación debe considerar la relación entre diferentes indicadores:
      .box___style_1.color___3(data-aos="fade-left").mb-5
        h5 Ejemplo aplicado
        p.mb-0 Un aumento de clics acompañado de una disminución de conversiones puede indicar que el incremento del tráfico no está generando un resultado equivalente en la siguiente etapa del proceso.
      p.mb-5 Una matriz permite relacionar los resultados, sus referencias y las acciones correspondientes:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-10
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 6.
                span Interpretación de indicadores de rendimiento
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Indicador
                      th.ajuste-border-tabla.texto-left Resultado
                      th.ajuste-border-tabla.texto-left Referencia
                      th.ajuste-border-tabla.texto-left Variación
                      th.texto-left Acción
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold CTR
                      td.ajuste-border-tabla.texto-left 2,5 %
                      td.ajuste-border-tabla.texto-left 2 %
                      td.ajuste-border-tabla.texto-left +0,5 p. p.
                      td.texto-left Mantener y revisar evolución.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Conversión
                      td.ajuste-border-tabla.texto-left 4 %
                      td.ajuste-border-tabla.texto-left 5 %
                      td.ajuste-border-tabla.texto-left −1 p. p.
                      td.texto-left Analizar el proceso de conversión.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold CPA
                      td.ajuste-border-tabla.texto-left $5.000
                      td.ajuste-border-tabla.texto-left $4.000
                      td.ajuste-border-tabla.texto-left +$1.000
                      td.texto-left Revisar eficiencia del gasto.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold ROI
                      td.ajuste-border-tabla.texto-left 50 %
                      td.ajuste-border-tabla.texto-left 40 %
                      td.ajuste-border-tabla.texto-left +10 p. p.
                      td.texto-left Mantener seguimiento.
          p.mb-0 La optimización consiste en realizar ajustes orientados a mejorar el rendimiento a partir de los resultados obtenidos. Los ámbitos de aplicación se desarrollan en el apartado 8.1.

</template>

<script>
export default {
  name: 'Tema6',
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
