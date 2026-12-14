<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 7
        h1 Seguimiento y evaluación del rendimiento digital
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___4.fit___box_1(data-aos="fade-right")
            p.mb-0 El seguimiento del rendimiento digital permite revisar periódicamente los resultados, identificar variaciones y comprobar su comportamiento frente a parámetros establecidos. A diferencia de una medición puntual, proporciona continuidad al análisis. La evaluación complementa este proceso al determinar el nivel de cumplimiento de los objetivos e identificar situaciones que requieren atención o ajustes.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t7/img1.png', alt='' style="max-width: 500px").m-auto
      #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.1 Métodos de seguimiento de resultados	
      p.mb-5 El seguimiento de resultados permite recopilar y organizar datos periódicamente mediante métodos manuales o herramientas digitales. Su elección depende del volumen de información, la frecuencia de actualización y las características de la actividad, manteniendo criterios uniformes de medición. Entre los principales métodos se encuentran:
      .box___color-text-imgleft.color___6(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t7/img2.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Tableros de control: reúnen indicadores para facilitar su consulta.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Informes periódicos: organizan resultados de un periodo determinado.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Hojas de seguimiento: registran y comparan valores entre fechas.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Reportes automatizados: recopilan y actualizan datos automáticamente.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Revisiones periódicas: permiten analizar el comportamiento de los indicadores. 
      p.mb-5 Un registro básico debe incluir el indicador, el periodo, el resultado, la referencia y la variación correspondiente:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 7.
                span Registro de seguimiento de resultados
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Periodo
                      th.ajuste-border-tabla.texto-left Indicador
                      th.ajuste-border-tabla.texto-left Resultado
                      th.ajuste-border-tabla.texto-left Referencia
                      th.texto-left Variación
                  tbody
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Semana 1
                      td.ajuste-border-tabla.texto-left Conversiones
                      td.ajuste-border-tabla.texto-left 80
                      td.ajuste-border-tabla.texto-left 100
                      td.texto-left −20
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Semana 2
                      td.ajuste-border-tabla.texto-left Conversiones
                      td.ajuste-border-tabla.texto-left 95
                      td.ajuste-border-tabla.texto-left 100
                      td.texto-left −5
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Semana 3
                      td.ajuste-border-tabla.texto-left Conversiones
                      td.ajuste-border-tabla.texto-left 108
                      td.ajuste-border-tabla.texto-left 100
                      td.texto-left +8
          p Los registros evidencian que las conversiones aumentan progresivamente: durante las dos primeras semanas permanecen por debajo de la referencia y, en la tercera, la superan en ocho conversiones.
          p.mb-5 Para que el seguimiento proporcione información útil, deben considerarse los siguientes criterios:
          .row.align-items-center.mb-0
            .col-xl-auto(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src="@/assets/curso/temas/t7/img3.png", alt="" style="width: 200px").m-auto
            .col-xl
              AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
                .row(titulo="Frecuencia de seguimiento").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 La periodicidad depende del comportamiento de la actividad analizada. Las actividades con cambios rápidos pueden requerir revisiones frecuentes, mientras que otros resultados pueden analizarse semanal, mensual o trimestralmente. La frecuencia debe permitir detectar cambios oportunamente, sin generar procesos innecesarios de recopilación y revisión.
                .row(titulo="Consistencia de la medición").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 El seguimiento requiere mantener criterios uniformes en las variables, los periodos y los métodos de cálculo. Cuando estos elementos cambian constantemente, las comparaciones pueden perder consistencia y dificultar la interpretación de los resultados. Por ello, es importante conservar condiciones equivalentes durante los periodos analizados.
      Separador
      #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.2 Comparación de resultados y parámetros de evaluación	
      p.mb-5 La comparación de resultados permite evaluar el rendimiento digital frente a metas, valores anteriores, promedios u otros parámetros, considerando las características del indicador y las condiciones de medición. Para ello, pueden utilizarse las siguientes referencias:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t7/img4.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Meta
                    p.mb-0.text-center Valor esperado para una actividad digital.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Resultado anterior
                    p.mb-0.text-center Valor previo para identificar cambios en el rendimiento.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Promedio
                    p.mb-0.text-center Valor calculado a partir de varios resultados.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Parámetro organizacional
                    p.mb-0.text-center Criterio para evaluar el cumplimiento de objetivos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Otra referencia definida
                    p.mb-0.text-center Valor seleccionado según las características de la actividad.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___3(data-aos="fade-right")
            p La comparación básica relaciona el resultado actual con su referencia:
            .call-to-action__text.color___6.mb-3
              h5.mb-0 Resultado actual ↔ Referencia
            p Cuando se dispone de información histórica, también puede calcularse la variación porcentual:
            p.mb-0 Variación (%) = ((Resultado actual − Resultado anterior) / Resultado anterior) × 100
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t7/img10.png', alt='' style="max-width: 500px").m-auto
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t7/img11.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            h5 Ejemplo aplicado
            p Si un indicador pasa de 500 a 600:
            .call-to-action__text.color___6.mb-3
              h5.mb-0 Variación = ((600 − 500) / 500) × 100 = 20 %
            p.mb-0 El resultado representa un incremento del 20 % respecto al periodo anterior.
      p.mb-5 Los parámetros de evaluación permiten clasificar los resultados de la siguiente manera:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t7/img12.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Cumplimiento
                    p.mb-0.text-center El resultado satisface el criterio establecido para el indicador. 
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Cumplimiento parcial
                    p.mb-0.text-center El resultado se aproxima a la referencia, pero requiere seguimiento.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Incumplimiento
                    p.mb-0.text-center El resultado no satisface el criterio establecido para el indicador. 
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t7/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Comportamiento excepcional
                    p.mb-0.text-center El resultado presenta una variación significativamente superior o inferior a la esperada.
      p.mb-5 Una matriz de evaluación facilita la comparación de indicadores frente a las metas establecidas:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-8
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 8.
                span Matriz de evaluación de resultados
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Indicador
                      th.ajuste-border-tabla.texto-left Resultado
                      th.ajuste-border-tabla.texto-left Meta
                      th.ajuste-border-tabla.texto-left Cumplimiento
                      th.texto-left Observación
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Visitas
                      td.ajuste-border-tabla.texto-left 5.200
                      td.ajuste-border-tabla.texto-left 5.000
                      td.ajuste-border-tabla.texto-left Cumple
                      td.texto-left Supera la meta.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Registros
                      td.ajuste-border-tabla.texto-left 180
                      td.ajuste-border-tabla.texto-left 200
                      td.ajuste-border-tabla.texto-left Parcial
                      td.texto-left Requiere seguimiento.
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Conversiones
                      td.ajuste-border-tabla.texto-left 75
                      td.ajuste-border-tabla.texto-left 100
                      td.ajuste-border-tabla.texto-left No cumple
                      td.texto-left Revisar comportamiento.
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold CPA
                      td.ajuste-border-tabla.texto-left $4.500
                      td.ajuste-border-tabla.texto-left $5.000
                      td.ajuste-border-tabla.texto-left Cumple
                      td.texto-left Se encuentra dentro del límite.
          p.mb-5 La interpretación depende del tipo de indicador: un valor superior puede ser favorable en indicadores de volumen, mientras que uno inferior puede serlo en indicadores de costo. Para realizar comparaciones consistentes, deben considerarse las siguientes condiciones:
          .row.align-items-center.mb-0
            .col-xl-auto(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src="@/assets/curso/temas/t7/img17.png", alt="" style="width: 200px").m-auto
            .col-xl
              AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
                .row(titulo="Periodos y condiciones de medición").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 La comparación debe tener en cuenta el periodo y las condiciones en que se obtuvieron los datos. Contrastar resultados de periodos con características muy diferentes puede conducir a interpretaciones incorrectas y afectar la evaluación del rendimiento.
                .row(titulo="Comparación entre canales digitales").ajuste-cajaAcordion.ajuste-vineta
                  p.mb-3 También es posible comparar resultados de diferentes canales o medios cuando se utilizan indicadores equivalentes. Por ejemplo, pueden contrastarse las conversiones obtenidas mediante distintas fuentes, siempre que se mantenga una metodología de medición consistente.
      Separador
      #t_7_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 7.3 Identificación de desviaciones y oportunidades de mejora
      .box___color-text-imgleft.color___6(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t7/img18.png', alt='' style="width: 500px").m-auto
          .col-xl.fit___box_container
            p Una desviación es la diferencia entre un resultado y su referencia. Su identificación permite reconocer oportunidades de mejora, previa verificación de los datos y las condiciones de medición. Las desviaciones se clasifican según el comportamiento de los resultados:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Desviación positiva:] el resultado supera favorablemente la referencia.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Desviación negativa:] el resultado se encuentra por debajo de la referencia.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b Desviación variable:] el resultado presenta fluctuaciones entre diferentes periodos.
      p La identificación de una desviación no implica necesariamente realizar cambios inmediatos. Primero debe verificarse la calidad de los datos, la metodología de cálculo y las condiciones de medición.
      p.mb-5 Las variaciones pueden relacionarse con diferentes factores que deben revisarse antes de tomar decisiones:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t7/img19.png", alt="" style="width: 200px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Factores relacionados con la actividad digital").ajuste-cajaAcordion.ajuste-vineta
              p Los factores relacionados con la actividad digital son:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cambios en el volumen de actividad.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Modificaciones en los canales utilizados.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cambios en las condiciones de operación.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cambios externos que afecten el comportamiento registrado.
            .row(titulo="Factores relacionados con la medición").ajuste-cajaAcordion.ajuste-vineta
              p Los factores relacionados con la medición son:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Variaciones en los periodos de medición.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Diferencias en la forma de recopilar los datos.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Problemas técnicos en las herramientas de medición.
      p.mb-5 La identificación y el análisis de desviaciones comprenden los siguientes pasos:
      .bg___color_4
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Detectar la desviación
                    p.mb-0 Se identifica la diferencia entre el resultado obtenido y el parámetro de referencia para determinar qué indicador requiere atención.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img20.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img21.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Verificar los datos
                    p.mb-0 Se revisan los registros, las fuentes de información y la metodología de cálculo para comprobar que la desviación identificada corresponde a datos confiables.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Analizar las causas
                    p.mb-0 Se examinan los factores que pudieron influir en el resultado, considerando las condiciones de operación, los canales utilizados y las características de la medición.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t7/img22.png', alt='' style="width: 300px").m-auto
      p.mb-0 La desviación verificada y el análisis de sus posibles causas permiten definir qué aspecto requiere intervención. La selección, implementación y evaluación del ajuste se desarrollan en el apartado 8.1.

</template>

<script>
export default {
  name: 'Tema7',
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
